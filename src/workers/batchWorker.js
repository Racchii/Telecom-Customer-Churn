/**
 * batchWorker.js
 *
 * Runs inside a Web Worker so CSV parsing + churn model predictions
 * never block the main UI thread.
 */

// ─── Inline calculateMonthlyCharges ─────────────────────────────────────────
function calculateMonthlyCharges(profile) {
  let bill = 0;

  if (profile.phoneService === 'Yes') {
    bill += 20.0;
    if (profile.multipleLines === 'Yes') bill += 10.0;
  }

  if (profile.internetService === 'Fiber optic') {
    bill += 55.0;
  } else if (profile.internetService === 'DSL') {
    bill += 30.0;
  }

  if (
    profile.internetService !== 'No' &&
    profile.internetService !== 'No internet service'
  ) {
    if (profile.onlineSecurity === 'Yes') bill += 7.5;
    if (profile.onlineBackup === 'Yes') bill += 8.0;
    if (profile.deviceProtection === 'Yes') bill += 9.5;
    if (profile.techSupport === 'Yes') bill += 8.5;
    if (profile.streamingTV === 'Yes') bill += 12.0;
    if (profile.streamingMovies === 'Yes') bill += 12.0;
  }

  if (profile.contract === 'One year') {
    bill *= 0.92;
  } else if (profile.contract === 'Two year') {
    bill *= 0.85;
  }

  return Math.round(bill * 100) / 100;
}

// ─── Inline predictChurn ─────────────────────────────────────────────────────
const COEFFICIENTS = {
  intercept: -0.9,
  tenure: -0.038,
  contract: {
    'Month-to-month': 1.25,
    'One year': -0.45,
    'Two year': -1.65,
  },
  internet: {
    'Fiber optic': 0.75,
    DSL: -0.15,
    No: -0.75,
  },
  security: {
    onlineSecurity: -0.35,
    techSupport: -0.45,
    deviceProtection: -0.2,
  },
  paperlessBilling: 0.25,
  paymentMethod: {
    'Electronic check': 0.4,
    'Mailed check': -0.1,
    'Bank transfer (automatic)': -0.35,
    'Credit card (automatic)': -0.4,
  },
  monthlyChargesRate: 0.008,
};

function predictChurn(customer) {
  let z = COEFFICIENTS.intercept;
  const details = [];

  const tenureVal = Number(customer.tenure) || 0;
  const tenureImpact = tenureVal * COEFFICIENTS.tenure;
  z += tenureImpact;
  details.push({
    feature: 'Customer Tenure',
    value: `${tenureVal} months`,
    impact: tenureImpact,
    type: tenureImpact > 0 ? 'risk' : 'protective',
    description:
      tenureVal > 12
        ? 'Longer relationship reduces churn likelihood.'
        : 'New account phase represents elevated risk.',
  });

  const contractType = customer.contract || 'Month-to-month';
  const contractImpact = COEFFICIENTS.contract[contractType] || 0;
  z += contractImpact;
  details.push({
    feature: 'Contract Term',
    value: contractType,
    impact: contractImpact,
    type: contractImpact > 0 ? 'risk' : 'protective',
    description:
      contractType === 'Month-to-month'
        ? 'No lock-in contract enables effortless churning.'
        : `Long-term (${contractType}) contract binds relationship.`,
  });

  const internetType = customer.internetService || 'No';
  const internetImpact = COEFFICIENTS.internet[internetType] || 0;
  z += internetImpact;
  details.push({
    feature: 'Internet Service Type',
    value: internetType === 'No' ? 'None' : internetType,
    impact: internetImpact,
    type: internetImpact > 0 ? 'risk' : 'protective',
    description:
      internetType === 'Fiber optic'
        ? 'Fiber customers show higher price sensitivity and expectations.'
        : internetType === 'DSL'
        ? 'DSL provides steady, lower-cost access.'
        : 'Simple phone service without data is highly stable.',
  });

  if (customer.onlineSecurity === 'Yes') {
    z += COEFFICIENTS.security.onlineSecurity;
    details.push({
      feature: 'Online Security Add-on',
      value: 'Active',
      impact: COEFFICIENTS.security.onlineSecurity,
      type: 'protective',
      description: 'Security services increase ecosystem lock-in.',
    });
  }

  if (customer.techSupport === 'Yes') {
    z += COEFFICIENTS.security.techSupport;
    details.push({
      feature: 'Premium Tech Support',
      value: 'Active',
      impact: COEFFICIENTS.security.techSupport,
      type: 'protective',
      description: 'Access to dedicated technical support drives loyalty.',
    });
  }

  if (customer.deviceProtection === 'Yes') {
    z += COEFFICIENTS.security.deviceProtection;
    details.push({
      feature: 'Device Protection Plan',
      value: 'Active',
      impact: COEFFICIENTS.security.deviceProtection,
      type: 'protective',
      description: 'Assurance on hardware maintains subscription comfort.',
    });
  }

  const paperless = customer.paperlessBilling === 'Yes';
  const paperlessImpact = paperless ? COEFFICIENTS.paperlessBilling : 0;
  z += paperlessImpact;
  if (paperless) {
    details.push({
      feature: 'Paperless Billing',
      value: 'Yes',
      impact: paperlessImpact,
      type: 'risk',
      description: 'Digital billing promotes monthly expense re-evaluation.',
    });
  }

  const payment = customer.paymentMethod || 'Electronic check';
  const paymentImpact = COEFFICIENTS.paymentMethod[payment] || 0;
  z += paymentImpact;
  details.push({
    feature: 'Payment Setup',
    value: payment,
    impact: paymentImpact,
    type: paymentImpact > 0 ? 'risk' : 'protective',
    description:
      payment === 'Electronic check'
        ? 'Manual electronic invoicing yields higher transactional friction.'
        : 'Automated billing avoids payment-due reminders.',
  });

  const monthlyCharge = Number(customer.monthlyCharges) || 0;
  const chargeImpact = monthlyCharge * COEFFICIENTS.monthlyChargesRate;
  z += chargeImpact;
  details.push({
    feature: 'Monthly Bill',
    value: `$${monthlyCharge.toFixed(2)}`,
    impact: chargeImpact,
    type: 'risk',
    description: `High billing tier ($${monthlyCharge.toFixed(2)}/mo) creates pricing strain.`,
  });

  const probability = 1 / (1 + Math.exp(-z));
  let tier = 'Low';
  if (probability >= 0.7) tier = 'High';
  else if (probability >= 0.35) tier = 'Medium';

  const drivers = details.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return {
    probability: Math.round(probability * 100) / 100,
    tier,
    drivers,
    zScore: z,
  };
}

// ─── Message handler ─────────────────────────────────────────────────────────
self.onmessage = (event) => {
  const { csvText } = event.data;

  try {
    const lines = csvText.split(/\r?\n/);
    if (lines.length < 2) {
      self.postMessage({ error: 'The uploaded CSV spreadsheet appears to be empty!' });
      return;
    }

    const headers = lines[0]
      .split(',')
      .map((h) => h.trim().replace(/^["']|["']$/g, ''));

    const parsedRecords = [];
    const total = lines.length - 1;

    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;

      const cols = lines[i].split(',').map((c) => c.trim().replace(/^["']|["']$/g, ''));
      if (cols.length < headers.length) continue;

      const rowObj = {};
      headers.forEach((hdr, idx) => {
        rowObj[hdr] = cols[idx];
      });

      const cleanRecord = {
        customerId: rowObj.customerId || `CSV-${1000 + i}`,
        name: rowObj.name || `Upload Row ${i}`,
        gender: rowObj.gender || 'Female',
        seniorCitizen: rowObj.seniorCitizen || 'No',
        partner: rowObj.partner || 'No',
        dependents: rowObj.dependents || 'No',
        tenure: parseInt(rowObj.tenure) || 12,
        phoneService: rowObj.phoneService || 'Yes',
        multipleLines: rowObj.multipleLines || 'No',
        internetService: rowObj.internetService || 'Fiber optic',
        onlineSecurity: rowObj.onlineSecurity || 'No',
        onlineBackup: rowObj.onlineBackup || 'No',
        deviceProtection: rowObj.deviceProtection || 'No',
        techSupport: rowObj.techSupport || 'No',
        streamingTV: rowObj.streamingTV || 'No',
        streamingMovies: rowObj.streamingMovies || 'No',
        contract: rowObj.contract || 'Month-to-month',
        paperlessBilling: rowObj.paperlessBilling || 'No',
        paymentMethod: rowObj.paymentMethod || 'Electronic check',
        monthlyCharges: parseFloat(rowObj.monthlyCharges) || 65.0,
      };

      cleanRecord.monthlyCharges = calculateMonthlyCharges(cleanRecord);

      const prediction = predictChurn(cleanRecord);
      cleanRecord.churnProbability = prediction.probability;
      cleanRecord.churnTier = prediction.tier;
      cleanRecord.churnDrivers = prediction.drivers;

      parsedRecords.push(cleanRecord);

      // Report progress every 50 rows
      if (i % 50 === 0) {
        self.postMessage({ progress: Math.round((i / total) * 100) });
      }
    }

    self.postMessage({ records: parsedRecords });
  } catch (err) {
    self.postMessage({ error: 'Error parsing CSV. Please ensure column names match our template headings.' });
  }
};
