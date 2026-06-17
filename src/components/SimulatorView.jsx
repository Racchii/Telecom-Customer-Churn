import React, { useState, useEffect } from 'react';
import { predictChurn } from '../models/churnModel';

export default function SimulatorView() {
  const [tenure, setTenure] = useState(12);
  const [charges, setCharges] = useState(70);
  const [contract, setContract] = useState('Month-to-month');
  const [internet, setInternet] = useState('Fiber optic');
  const [payment, setPayment] = useState('Electronic check');
  
  // Switches
  const [security, setSecurity] = useState(false);
  const [support, setSupport] = useState(false);
  const [protection, setProtection] = useState(false);
  const [paperless, setPaperless] = useState(false);

  // Model prediction outputs
  const [prediction, setPrediction] = useState({
    probability: 0,
    tier: 'Low',
    drivers: [],
    zScore: 0
  });
  
  const [script, setScript] = useState('');

  // Re-run predictions on state modification
  useEffect(() => {
    const customProfile = {
      name: 'Simulated Subscriber',
      tenure,
      monthlyCharges: charges,
      contract,
      internetService: internet,
      paymentMethod: payment,
      onlineSecurity: security ? 'Yes' : 'No',
      techSupport: support ? 'Yes' : 'No',
      deviceProtection: protection ? 'Yes' : 'No',
      paperlessBilling: paperless ? 'Yes' : 'No'
    };

    const res = predictChurn(customProfile);
    setPrediction(res);

    // Dynamic Retention Script Playbook Builder
    const probPercent = Math.round(res.probability * 100);
    const newMonthly = (charges * 0.90).toFixed(2); // 10% hypothetical contract discount

    let retentionScript = '';
    if (res.probability >= 0.70) {
      retentionScript = `[AGENT PRIORITY CALL PATHWAY - CHURN THREAT ACTIVE]
      
Target Persona: Customer (Cancel Risk: ${probPercent}%)
Tenure: ${tenure} months | Monthly Bill: $${charges.toFixed(2)} | Contract: ${contract}

1. CONTEXT: Connect with empathy. Recognize customer tenure and address pricing issues.
   "Hi customer, thank you for choosing TeleRisk. I'm reaching out today as an Account Manager to personally thank you for your ${tenure} months of business, and to conduct a brief audit of your current ${contract} account to see if we can secure you better value."

2. DISCOVER & OFFER: Acknowledge high prices. Pitch a contract transition.
   "Looking at your profile, I see you are on our high-speed ${internet} service. Since you are on a flexible Month-to-month billing cycle, your expenses are currently $${charges.toFixed(2)}/mo. 
   I want to offer you our Loyalty Shield bundle. If we transition you to a stable 12-month value plan, we can immediately drop your monthly billing rate down to $${newMonthly}. Additionally, I will add premium Online Security and dedicated Tech Support directly to your account for $0.00."

3. RE-ASSURANCE: Lock in value, reduce billing friction, and secure agreement.
   "This gives you a dedicated technical team for any troubleshooting, keeps your rates fully frozen, and guarantees you save over $100 annually. Does this package sound like a better fit for your household?"`;
    } else if (res.probability >= 0.35) {
      retentionScript = `[PREVENTATIVE RETENTION PATHWAY - STRENGTHEN ENGAGEMENT]
      
Target Persona: Customer (Cancel Risk: ${probPercent}%)
Active contract: ${contract} | Core Products: ${internet} Internet

1. VALUE INQUIRY: Build positive verification.
   "Hello customer, thank you for contacting service. I see you've been a subscriber for ${tenure} months, and we appreciate your loyalty. I wanted to verify how your high-speed ${internet} lines have been performing for you?"

2. ADD-ON UPGRADE PATHWAY:
   "To ensure you are fully protected online, I'm authorized today to offer you a complimentary 6-month license of our Online Security Shield. If we link a convenient automatic payment transfer (which shaves another $5 off your next invoice), we can keep your security active forever with absolutely no price increases."`;
    } else {
      retentionScript = `[VIP RELATIONSHIP UPGRADE PATHWAY - ACQUISITION & UPSELL]
    
Target Persona: Customer (Cancel Risk: ${probPercent}%)
Status: Highly Secure | Tenure: ${tenure} months

1. REINFORCE LOYALTY:
   "Hi customer, thank you for being a valued part of the TeleRisk family for ${tenure} months! Your account is categorized as a Premium Account, and we want to reward your loyal relationship."

2. STRATEGIC BUNDLE UPSELL:
   "Because you currently have highly secure ${contract} contract terms, you qualify for our Premium Entertainment Upgrade. We can add both Streaming TV and Movies directly to your package for a special combined loyalty price of just $15.00/mo, letting you cut your cord and unify your billing in one convenient place!"`;
    }

    setScript(retentionScript);
  }, [tenure, charges, contract, internet, payment, security, support, protection, paperless]);

  // Copy helper
  const handleCopyScript = () => {
    navigator.clipboard.writeText(script);
    alert('Simulator Churn Retention Script copied to clipboard!');
  };

  const probPercent = Math.round(prediction.probability * 100);
  const gaugeOffset = 345 - (345 * (probPercent / 100));

  let labelText = 'Low Risk';
  let strokeColor = '#10b981';
  let labelColorClass = 'low';

  if (prediction.tier === 'High') {
    labelText = 'High Churn Threat';
    strokeColor = '#f43f5e';
    labelColorClass = 'high';
  } else if (prediction.tier === 'Medium') {
    labelText = 'Medium Churn Risk';
    strokeColor = '#f59e0b';
    labelColorClass = 'medium';
  }

  // Icon maps
  const arrowUp = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ width: '12px', height: '12px', marginRight: '2px', display: 'inline-block', verticalAlign: 'middle' }}>
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  );

  const arrowDown = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ width: '12px', height: '12px', marginRight: '2px', display: 'inline-block', verticalAlign: 'middle' }}>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  );

  return (
    <section className="app-view active" id="view-simulator-section">
      <div className="simulator-layout">
        
        {/* Input Settings Panel */}
        <div className="glass-card">
          <h3 className="sim-panel-title">Interactive Customer Profile Settings</h3>
          
          <div className="sim-toggle-grid">
            {/* Tenure Slider */}
            <div className="form-group-sim" style={{ gridColumn: 'span 2' }}>
              <label>
                <span>Customer Tenure (Months)</span>
                <span className="value-bubble">{tenure} mo</span>
              </label>
              <input 
                type="range" 
                className="slider-custom" 
                min="1" 
                max="72" 
                value={tenure} 
                onChange={(e) => setTenure(parseInt(e.target.value))}
              />
            </div>
            
            {/* Monthly Bill Charges Slider */}
            <div className="form-group-sim" style={{ gridColumn: 'span 2' }}>
              <label>
                <span>Simulated Monthly Charge ($)</span>
                <span className="value-bubble">${charges.toFixed(2)}</span>
              </label>
              <input 
                type="range" 
                className="slider-custom" 
                min="15" 
                max="120" 
                value={charges} 
                onChange={(e) => setCharges(parseFloat(e.target.value))}
              />
            </div>
            
            {/* Contract dropdown */}
            <div className="form-group-sim">
              <label>Contract Type</label>
              <select 
                className="filter-select" 
                style={{ width: '100%' }}
                value={contract}
                onChange={(e) => setContract(e.target.value)}
              >
                <option value="Month-to-month">Month-to-month</option>
                <option value="One year">One year</option>
                <option value="Two year">Two year</option>
              </select>
            </div>
            
            {/* Internet connection dropdown */}
            <div className="form-group-sim">
              <label>Internet Service Type</label>
              <select 
                className="filter-select" 
                style={{ width: '100%' }}
                value={internet}
                onChange={(e) => setInternet(e.target.value)}
              >
                <option value="Fiber optic">Fiber optic</option>
                <option value="DSL">DSL</option>
                <option value="No">None</option>
              </select>
            </div>
            
            {/* Payment Setup */}
            <div className="form-group-sim" style={{ gridColumn: 'span 2' }}>
              <label>Payment Method</label>
              <select 
                className="filter-select" 
                style={{ width: '100%' }}
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
              >
                <option value="Electronic check">Electronic check (manual)</option>
                <option value="Mailed check">Mailed check (manual)</option>
                <option value="Bank transfer (automatic)">Bank transfer (automatic)</option>
                <option value="Credit card (automatic)">Credit card (automatic)</option>
              </select>
            </div>
          </div>
          
          <h3 className="sim-panel-title" style={{ marginTop: '2rem' }}>Subscription Features & Protection Toggles</h3>
          
          <div className="sim-toggle-grid">
            {/* Online Security Switch */}
            <div className="switch-group">
              <span className="switch-label">Online Security</span>
              <label className="switch-btn">
                <input 
                  type="checkbox" 
                  checked={security} 
                  onChange={(e) => setSecurity(e.target.checked)}
                />
                <span className="switch-slider"></span>
              </label>
            </div>
            
            {/* Premium Tech Support Switch */}
            <div className="switch-group">
              <span className="switch-label">Premium Tech Support</span>
              <label className="switch-btn">
                <input 
                  type="checkbox" 
                  checked={support} 
                  onChange={(e) => setSupport(e.target.checked)}
                />
                <span className="switch-slider"></span>
              </label>
            </div>
            
            {/* Device Protection Switch */}
            <div className="switch-group">
              <span className="switch-label">Device Protection</span>
              <label className="switch-btn">
                <input 
                  type="checkbox" 
                  checked={protection} 
                  onChange={(e) => setProtection(e.target.checked)}
                />
                <span className="switch-slider"></span>
              </label>
            </div>
            
            {/* Paperless Billing Switch */}
            <div className="switch-group">
              <span className="switch-label">Paperless Billing</span>
              <label className="switch-btn">
                <input 
                  type="checkbox" 
                  checked={paperless} 
                  onChange={(e) => setPaperless(e.target.checked)}
                />
                <span className="switch-slider"></span>
              </label>
            </div>
          </div>
        </div>
        
        {/* Output Metrics Panel */}
        <div className="glass-card sim-result-card">
          <h3 className="sim-panel-title">Predictive Model Outputs</h3>
          
          <div className="sim-metric-holder">
            <div className="gauge-holder">
              <svg className="gauge-svg">
                <circle className="gauge-bg" cx="70" cy="70" r="55"></circle>
                <circle 
                  className="gauge-fill" 
                  id="sim-gauge-fill" 
                  cx="70" 
                  cy="70" 
                  r="55" 
                  stroke={strokeColor}
                  strokeDasharray="345" 
                  strokeDashoffset={gaugeOffset}
                ></circle>
              </svg>
              <div className="gauge-text-overlay">
                <div className="gauge-percent">{probPercent}%</div>
                <div className="gauge-label">Risk Score</div>
              </div>
            </div>
            <div className={`sim-risk-label ${labelColorClass}`} style={{ marginTop: '1rem' }}>
              {labelText}
            </div>
          </div>
          
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>Explainable AI: Key Churn Drivers</h4>
            <div className="drivers-list">
              {prediction.drivers.slice(0, 3).map((drv, i) => {
                const isRisk = drv.type === 'risk';
                return (
                  <div key={i} className={`driver-item ${isRisk ? 'risk' : 'protective'}`}>
                    <div className="driver-icon-holder">
                      {isRisk ? arrowUp : arrowDown}
                    </div>
                    <div className="driver-content">
                      <div className="driver-name">{drv.feature}: <span style={{ fontWeight: 700 }}>{drv.value}</span></div>
                      <div className="driver-desc">{drv.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* AI script box */}
          <div className="ai-retention-box">
            <div className="ai-header">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
              <span>Automated Retention Script Playbook</span>
            </div>
            <div className="ai-script-body" style={{ whiteSpace: 'pre-line' }}>
              {script}
            </div>
            <button className="copy-btn" onClick={handleCopyScript}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              Copy Retention Script
            </button>
          </div>
        </div>
        
      </div>
    </section>
  );
}
