/**
 * mockDatabase.js
 * 
 * Provides a highly realistic pre-populated dataset of 105 telecom customers.
 * Each customer has demographic, service, financial, and contract data.
 * 
 * Churn scores are calculated at runtime using `predictChurn` to ensure alignment.
 */

import { predictChurn } from '../models/churnModel';

const firstNames = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen", "Christopher", "Nancy", "Daniel", "Lisa", "Matthew", "Betty", "Anthony", "Margaret", "Mark", "Sandra", "Donald", "Ashley", "Steven", "Kimberly", "Paul", "Emily", "Andrew", "Donna", "Joshua", "Michelle", "Kenneth", "Carol", "Kevin", "Amanda", "Brian", "Melissa", "George", "Deborah", "Timothy", "Stephanie", "Ronald", "Rebecca", "Edward", "Sharon", "Jason", "Laura", "Jeffrey", "Cynthia", "Gary", "Kathleen", "Ryan", "Amy", "Nicholas", "Shirley", "Gary", "Angela", "Eric", "Helen", "Stephen", "Anna", "Jonathan", "Brenda", "Larry", "Pamela", "Justin", "Nicole", "Scott", "Emma", "Brandon", "Samantha", "Benjamin", "Katherine", "Samuel", "Christine", "Gregory", "Debra", "Alexander", "Rachel", "Frank", "Carolyn", "Patrick", "Janet", "Raymond", "Catherine", "Jack", "Maria", "Dennis", "Heather", "Jerry", "Diane", "Tyler", "Virginia"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts", "Gomez", "Phillips", "Evans", "Turner", "Diaz", "Parker", "Cruz", "Edwards", "Collins", "Reyes", "Stewart", "Morris", "Morales", "Murphy", "Cook", "Rogers", "Gutierrez", "Ortiz", "Morgan", "Cooper", "Peterson", "Bailey", "Reed", "Kelly", "Howard", "Ramos", "Kim", "Cox", "Ward", "Richardson", "Watson", "Brooks", "Chavez", "Wood", "James", "Bennett", "Gray", "Mendoza", "Ruiz", "Hughes", "Price", "Alvarez", "Castillo", "Sanders", "Patel", "Myers", "Long", "Ross", "Foster", "Jimenez"];

const paymentMethods = [
  "Electronic check",
  "Mailed check",
  "Bank transfer (automatic)",
  "Credit card (automatic)"
];

const contracts = ["Month-to-month", "One year", "Two year"];
const internetServices = ["Fiber optic", "DSL", "No"];

// Helper to generate a unique Customer ID (e.g. 5621-TRQWB)
const generateId = () => {
  const num = Math.floor(1000 + Math.random() * 9000);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let str = "";
  for (let i = 0; i < 5; i++) {
    str += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${num}-${str}`;
};

// Helper to calculate realistic Monthly Charges based on products selected
export const calculateMonthlyCharges = (profile) => {
  let bill = 0;
  
  // Base Phone service
  if (profile.phoneService === "Yes") {
    bill += 20.00;
    if (profile.multipleLines === "Yes") {
      bill += 10.00;
    }
  }
  
  // Internet base charges
  if (profile.internetService === "Fiber optic") {
    bill += 55.00;
  } else if (profile.internetService === "DSL") {
    bill += 30.00;
  }
  
  // Add-on products (only valid if they have internet service)
  if (profile.internetService !== "No" && profile.internetService !== "No internet service") {
    if (profile.onlineSecurity === "Yes") bill += 7.50;
    if (profile.onlineBackup === "Yes") bill += 8.00;
    if (profile.deviceProtection === "Yes") bill += 9.50;
    if (profile.techSupport === "Yes") bill += 8.50;
    if (profile.streamingTV === "Yes") bill += 12.00;
    if (profile.streamingMovies === "Yes") bill += 12.00;
  }
  
  // Slight contract discounts
  if (profile.contract === "One year") {
    bill *= 0.92; // 8% off
  } else if (profile.contract === "Two year") {
    bill *= 0.85; // 15% off
  }
  
  return Math.round(bill * 100) / 100;
};

// Generate the database
const generateDataset = () => {
  const dataset = [];
  
  // Seed 10 specific, highly realistic profiles representing key archetypes
  const archetypes = [
    {
      name: "Sarah Jenkins",
      gender: "Female",
      seniorCitizen: "Yes",
      partner: "No",
      dependents: "No",
      tenure: 3,
      phoneService: "Yes",
      multipleLines: "Yes",
      internetService: "Fiber optic",
      onlineSecurity: "No",
      onlineBackup: "No",
      deviceProtection: "No",
      techSupport: "No",
      streamingTV: "Yes",
      streamingMovies: "Yes",
      contract: "Month-to-month",
      paperlessBilling: "Yes",
      paymentMethod: "Electronic check",
      notes: "High risk archetype: Senior, short tenure, expensive fiber service with no security support add-ons, electronic bill checking."
    },
    {
      name: "Arthur Pendelton",
      gender: "Male",
      seniorCitizen: "No",
      partner: "Yes",
      dependents: "Yes",
      tenure: 68,
      phoneService: "Yes",
      multipleLines: "Yes",
      internetService: "DSL",
      onlineSecurity: "Yes",
      onlineBackup: "Yes",
      deviceProtection: "Yes",
      techSupport: "Yes",
      streamingTV: "No",
      streamingMovies: "Yes",
      contract: "Two year",
      paperlessBilling: "No",
      paymentMethod: "Credit card (automatic)",
      notes: "Loyal archetype: Long tenure, robust protection suite, locked in contract, automatic payments."
    },
    {
      name: "Marcus Aurelius",
      gender: "Male",
      seniorCitizen: "No",
      partner: "No",
      dependents: "No",
      tenure: 14,
      phoneService: "Yes",
      multipleLines: "No",
      internetService: "Fiber optic",
      onlineSecurity: "No",
      onlineBackup: "Yes",
      deviceProtection: "No",
      techSupport: "Yes",
      contract: "One year",
      paperlessBilling: "Yes",
      paymentMethod: "Bank transfer (automatic)",
      notes: "Moderate risk: Solid products but fiber bills are rising; automatic billing provides stability."
    },
    {
      name: "Elena Rostova",
      gender: "Female",
      seniorCitizen: "Yes",
      partner: "Yes",
      dependents: "No",
      tenure: 8,
      phoneService: "Yes",
      multipleLines: "No",
      internetService: "Fiber optic",
      onlineSecurity: "No",
      onlineBackup: "No",
      deviceProtection: "No",
      techSupport: "No",
      streamingTV: "No",
      streamingMovies: "No",
      contract: "Month-to-month",
      paperlessBilling: "Yes",
      paymentMethod: "Electronic check",
      notes: "Critical churn risk: month-to-month, fiber optic, zero protection plan, senior, manual payment."
    },
    {
      name: "David Beckham",
      gender: "Male",
      seniorCitizen: "No",
      partner: "Yes",
      dependents: "Yes",
      tenure: 48,
      phoneService: "No",
      multipleLines: "No phone service",
      internetService: "DSL",
      onlineSecurity: "Yes",
      onlineBackup: "No",
      deviceProtection: "Yes",
      techSupport: "Yes",
      streamingTV: "Yes",
      streamingMovies: "Yes",
      contract: "Two year",
      paperlessBilling: "No",
      paymentMethod: "Mailed check",
      notes: "Highly secure DSL internet-only customer with multiyear contract."
    },
    {
      name: "Sophia Martinez",
      gender: "Female",
      seniorCitizen: "No",
      partner: "No",
      dependents: "No",
      tenure: 2,
      phoneService: "Yes",
      multipleLines: "No",
      internetService: "No",
      onlineSecurity: "No internet service",
      onlineBackup: "No internet service",
      deviceProtection: "No internet service",
      techSupport: "No internet service",
      streamingTV: "No internet service",
      streamingMovies: "No internet service",
      contract: "Month-to-month",
      paperlessBilling: "No",
      paymentMethod: "Mailed check",
      notes: "Low cost mobile-only subscriber, volatile due to brief tenure."
    },
    {
      name: "Gautam Adani",
      gender: "Male",
      seniorCitizen: "No",
      partner: "Yes",
      dependents: "Yes",
      tenure: 72,
      phoneService: "Yes",
      multipleLines: "Yes",
      internetService: "Fiber optic",
      onlineSecurity: "Yes",
      onlineBackup: "Yes",
      deviceProtection: "Yes",
      techSupport: "Yes",
      streamingTV: "Yes",
      streamingMovies: "Yes",
      contract: "Two year",
      paperlessBilling: "Yes",
      paymentMethod: "Credit card (automatic)",
      notes: "Super VIP account: Full suite of products, highest tier, fully automatic, maximum tenure."
    },
    {
      name: "Chloe Vandeberg",
      gender: "Female",
      seniorCitizen: "No",
      partner: "Yes",
      dependents: "No",
      tenure: 11,
      phoneService: "Yes",
      multipleLines: "Yes",
      internetService: "Fiber optic",
      onlineSecurity: "No",
      onlineBackup: "Yes",
      deviceProtection: "No",
      techSupport: "No",
      streamingTV: "Yes",
      streamingMovies: "No",
      contract: "Month-to-month",
      paperlessBilling: "Yes",
      paymentMethod: "Electronic check",
      notes: "High risk: expensive bundle, no safety net, paying via electronic checks."
    },
    {
      name: "Devin Booker",
      gender: "Male",
      seniorCitizen: "No",
      partner: "No",
      dependents: "No",
      tenure: 24,
      phoneService: "Yes",
      multipleLines: "No",
      internetService: "DSL",
      onlineSecurity: "Yes",
      onlineBackup: "Yes",
      deviceProtection: "No",
      techSupport: "No",
      streamingTV: "No",
      streamingMovies: "No",
      contract: "One year",
      paperlessBilling: "No",
      paymentMethod: "Bank transfer (automatic)",
      notes: "Stable mid-range user with one year contract."
    },
    {
      name: "Li Wei",
      gender: "Male",
      seniorCitizen: "Yes",
      partner: "No",
      dependents: "No",
      tenure: 5,
      phoneService: "Yes",
      multipleLines: "No",
      internetService: "DSL",
      onlineSecurity: "No",
      onlineBackup: "No",
      deviceProtection: "Yes",
      techSupport: "No",
      streamingTV: "No",
      streamingMovies: "No",
      contract: "Month-to-month",
      paperlessBilling: "Yes",
      paymentMethod: "Electronic check",
      notes: "Elevated risk DSL user, newly joined, paperless billing and manual check payments."
    }
  ];

  // Initialize archetypes
  archetypes.forEach((arch) => {
    const customerId = generateId();
    const monthly = calculateMonthlyCharges(arch);
    const total = Math.round(monthly * arch.tenure * 100) / 100;
    
    const record = {
      customerId,
      name: arch.name,
      gender: arch.gender,
      seniorCitizen: arch.seniorCitizen || "No",
      partner: arch.partner,
      dependents: arch.dependents,
      tenure: arch.tenure,
      phoneService: arch.phoneService,
      multipleLines: arch.multipleLines,
      internetService: arch.internetService,
      onlineSecurity: arch.onlineSecurity,
      onlineBackup: arch.onlineBackup || "No",
      deviceProtection: arch.deviceProtection || "No",
      techSupport: arch.techSupport,
      streamingTV: arch.streamingTV || "No",
      streamingMovies: arch.streamingMovies || "No",
      contract: arch.contract,
      paperlessBilling: arch.paperlessBilling || "No",
      paymentMethod: arch.paymentMethod,
      monthlyCharges: monthly,
      totalCharges: total
    };

    // Run prediction
    const modelResult = predictChurn(record);
    record.churnProbability = modelResult.probability;
    record.churnTier = modelResult.tier;
    record.churnDrivers = modelResult.drivers;

    dataset.push(record);
  });

  // Populate remaining 95 records dynamically with structured randomization
  for (let i = 0; i < 95; i++) {
    const gender = Math.random() > 0.5 ? "Male" : "Female";
    const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const fullName = `${fName} ${lName}`;
    
    const seniorCitizen = Math.random() > 0.85 ? "Yes" : "No";
    const partner = Math.random() > 0.5 ? "Yes" : "No";
    const dependents = partner === "Yes" && Math.random() > 0.4 ? "Yes" : "No";
    
    // Tenure structured bias: older customers have longer contracts
    const contract = contracts[Math.floor(Math.random() * contracts.length)];
    let tenure = 1;
    if (contract === "Month-to-month") {
      tenure = Math.floor(1 + Math.random() * 18); // Short tenure bias
    } else if (contract === "One year") {
      tenure = Math.floor(10 + Math.random() * 30);
    } else {
      tenure = Math.floor(24 + Math.random() * 48); // Long tenure bias
    }

    const phoneService = Math.random() > 0.1 ? "Yes" : "No";
    let multipleLines = "No";
    if (phoneService === "Yes") {
      multipleLines = Math.random() > 0.45 ? "Yes" : "No";
    } else {
      multipleLines = "No phone service";
    }

    // 40% Fiber, 40% DSL, 20% None
    const randInt = Math.random();
    const internetService = randInt < 0.4 ? "Fiber optic" : (randInt < 0.8 ? "DSL" : "No");

    let onlineSecurity = "No";
    let onlineBackup = "No";
    let deviceProtection = "No";
    let techSupport = "No";
    let streamingTV = "No";
    let streamingMovies = "No";

    if (internetService !== "No") {
      onlineSecurity = Math.random() > 0.65 ? "Yes" : "No";
      onlineBackup = Math.random() > 0.60 ? "Yes" : "No";
      deviceProtection = Math.random() > 0.60 ? "Yes" : "No";
      techSupport = Math.random() > 0.65 ? "Yes" : "No";
      streamingTV = Math.random() > 0.50 ? "Yes" : "No";
      streamingMovies = Math.random() > 0.50 ? "Yes" : "No";
    } else {
      onlineSecurity = "No internet service";
      onlineBackup = "No internet service";
      deviceProtection = "No internet service";
      techSupport = "No internet service";
      streamingTV = "No internet service";
      streamingMovies = "No internet service";
    }

    const paperlessBilling = Math.random() > 0.4 ? "Yes" : "No";
    
    // Payment method weights: Month-to-month contracts have more Electronic checks
    let paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    if (contract === "Month-to-month" && Math.random() > 0.4) {
      paymentMethod = "Electronic check";
    }

    const record = {
      customerId: generateId(),
      name: fullName,
      gender,
      seniorCitizen,
      partner,
      dependents,
      tenure,
      phoneService,
      multipleLines,
      internetService,
      onlineSecurity,
      onlineBackup,
      deviceProtection,
      techSupport,
      streamingTV,
      streamingMovies,
      contract,
      paperlessBilling,
      paymentMethod,
    };

    const monthly = calculateMonthlyCharges(record);
    record.monthlyCharges = monthly;
    record.totalCharges = Math.round(monthly * tenure * 100) / 100;

    // Run prediction logic
    const prediction = predictChurn(record);
    record.churnProbability = prediction.probability;
    record.churnTier = prediction.tier;
    record.churnDrivers = prediction.drivers;

    dataset.push(record);
  }

  return dataset;
};

let cachedDatabase = null;

export const getCustomers = () => {
  if (!cachedDatabase) {
    cachedDatabase = generateDataset();
  }
  return cachedDatabase;
};

/**
 * Insert or update a customer record in memory.
 * @param {Object} customer - The customer record to save
 */
export const saveCustomer = (customer) => {
  const list = getCustomers();
  const idx = list.findIndex(c => c.customerId === customer.customerId);
  
  // Recalculate bill and total based on parameters
  customer.monthlyCharges = calculateMonthlyCharges(customer);
  customer.totalCharges = Math.round(customer.monthlyCharges * customer.tenure * 100) / 100;

  // Recalculate churn parameters
  const prediction = predictChurn(customer);
  customer.churnProbability = prediction.probability;
  customer.churnTier = prediction.tier;
  customer.churnDrivers = prediction.drivers;

  if (idx !== -1) {
    list[idx] = customer;
  } else {
    list.unshift(customer);
  }
  return customer;
};

export const MockDatabase = {
  getCustomers,
  saveCustomer,
  calculateMonthlyCharges
};
export default MockDatabase;
