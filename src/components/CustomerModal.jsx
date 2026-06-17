import React, { useState, useEffect } from 'react';
import { predictChurn } from '../models/churnModel';

export default function CustomerModal({ customer, onClose, onUpdateCustomer }) {
  const [script, setScript] = useState('');

  // Generate unique retention script whenever the active customer changes
  useEffect(() => {
    if (!customer) return;

    const probPercent = Math.round(customer.churnProbability * 100);
    const newMonthly = (customer.monthlyCharges * 0.90).toFixed(2); // 10% loyalty reduction offer

    let retentionScript = '';
    if (customer.churnProbability >= 0.70) {
      retentionScript = `[AGENT PRIORITY CALL PATHWAY - CHURN THREAT ACTIVE]
      
Target Persona: ${customer.name} (Cancel Risk: ${probPercent}%)
Tenure: ${customer.tenure} months | Monthly Bill: $${customer.monthlyCharges.toFixed(2)} | Contract: ${customer.contract}

1. CONTEXT: Connect with empathy. Recognize customer tenure and address pricing issues.
   "Hi ${customer.name}, thank you for choosing TeleRisk. I'm reaching out today as an Account Manager to personally thank you for your ${customer.tenure} months of business, and to conduct a brief audit of your current ${customer.contract} account to see if we can secure you better value."

2. DISCOVER & OFFER: Acknowledge high prices. Pitch a contract transition.
   "Looking at your profile, I see you are on our high-speed ${customer.internetService} service. Since you are on a flexible Month-to-month billing cycle, your expenses are currently $${customer.monthlyCharges.toFixed(2)}/mo. 
   I want to offer you our Loyalty Shield bundle. If we transition you to a stable 12-month value plan, we can immediately drop your monthly billing rate down to $${newMonthly}. Additionally, I will add premium Online Security and dedicated Tech Support directly to your account for $0.00."

3. RE-ASSURANCE: Lock in value, reduce billing friction, and secure agreement.
   "This gives you a dedicated technical team for any troubleshooting, keeps your rates fully frozen, and guarantees you save over $100 annually. Does this package sound like a better fit for your household?"`;
    } else if (customer.churnProbability >= 0.35) {
      retentionScript = `[PREVENTATIVE RETENTION PATHWAY - STRENGTHEN ENGAGEMENT]
      
Target Persona: ${customer.name} (Cancel Risk: ${probPercent}%)
Active contract: ${customer.contract} | Core Products: ${customer.internetService} Internet

1. VALUE INQUIRY: Build positive verification.
   "Hello ${customer.name}, thank you for contacting service. I see you've been a subscriber for ${customer.tenure} months, and we appreciate your loyalty. I wanted to verify how your high-speed ${customer.internetService} lines have been performing for you?"

2. ADD-ON UPGRADE PATHWAY:
   "To ensure you are fully protected online, I'm authorized today to offer you a complimentary 6-month license of our Online Security Shield. If we link a convenient automatic payment transfer (which shaves another $5 off your next invoice), we can keep your security active forever with absolutely no price increases."`;
    } else {
      retentionScript = `[VIP RELATIONSHIP UPGRADE PATHWAY - ACQUISITION & UPSELL]
    
Target Persona: ${customer.name} (Cancel Risk: ${probPercent}%)
Status: Highly Secure | Tenure: ${customer.tenure} months

1. REINFORCE LOYALTY:
   "Hi ${customer.name}, thank you for being a valued part of the TeleRisk family for ${customer.tenure} months! Your account is categorized as a Premium Account, and we want to reward your loyal relationship."

2. STRATEGIC BUNDLE UPSELL:
   "Because you currently have highly secure ${customer.contract} contract terms, you qualify for our Premium Entertainment Upgrade. We can add both Streaming TV and Movies directly to your package for a special combined loyalty price of just $15.00/mo, letting you cut your cord and unify your billing in one convenient place!"`;
    }

    setScript(retentionScript);
  }, [customer]);

  if (!customer) return null;

  const probPercent = Math.round(customer.churnProbability * 100);
  const gaugeOffset = 345 - (345 * (probPercent / 100));

  let colorClass = 'low';
  let strokeColor = '#10b981';
  let riskTitleText = 'Highly Stable Subscriber';
  let riskSummaryText = `Healthy customer relationship. With low cancel probabilities (${probPercent}%) backed by long-term tenure or automatic invoicing setups, they are excellent candidates for standard upselling models.`;

  if (customer.churnTier === 'High') {
    colorClass = 'high';
    strokeColor = '#f43f5e';
    riskTitleText = 'High Retention Threat';
    riskSummaryText = `This account requires immediate proactive engagement. Standard mathematical predictors show a ${probPercent}% likelihood of cancellation, fueled mainly by contract setup combined with high billing levels.`;
  } else if (customer.churnTier === 'Medium') {
    colorClass = 'medium';
    strokeColor = '#f59e0b';
    riskTitleText = 'Moderate Churn Risk';
    riskSummaryText = `Sub-critical tier account risk. The customer shows average engagement but remains price sensitive. Adding small ecosystem locks (like online security) would effectively insulate the risk.`;
  }

  // Copy helper
  const handleCopyScript = () => {
    navigator.clipboard.writeText(script);
    alert('Customer Profile Retention Script copied to clipboard!');
  };

  // SVGs for indicator states
  const checkIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px', color: '#10b981', marginRight: '6px' }}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  const crossIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px', color: '#6b7280', marginRight: '6px' }}>
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );

  const arrowUp = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ width: '12px', height: '12px' }}>
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  );

  const arrowDown = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ width: '12px', height: '12px' }}>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  );

  const services = [
    { key: 'phoneService', label: 'Phone Service' },
    { key: 'multipleLines', label: 'Multiple Lines' },
    { key: 'internetService', label: 'Internet Access', complexVal: true },
    { key: 'onlineSecurity', label: 'Online Security' },
    { key: 'onlineBackup', label: 'Cloud Backup' },
    { key: 'deviceProtection', label: 'Device Protection' },
    { key: 'techSupport', label: 'Tech Support' },
    { key: 'streamingTV', label: 'Streaming TV' },
    { key: 'streamingMovies', label: 'Streaming Movies' }
  ];

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal-sidebar" onClick={(e) => e.stopPropagation()}>
        
        {/* Header section */}
        <div className="modal-header">
          <div>
            <div className="customer-header-title">{customer.name}</div>
            <div className="customer-header-id">Customer ID: {customer.customerId}</div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        {/* Churn Risk Gauge */}
        <div>
          <div className="profile-card-group-title">Churn Probability Analysis</div>
          <div className="risk-analysis-section">
            <div className="gauge-holder">
              <svg className="gauge-svg">
                <circle className="gauge-bg" cx="70" cy="70" r="55"></circle>
                <circle 
                  className="gauge-fill" 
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
            <div className="risk-analysis-text">
              <h4 style={{ color: strokeColor }}>{riskTitleText}</h4>
              <p>{riskSummaryText}</p>
            </div>
          </div>
        </div>
        
        {/* Churn Drivers */}
        <div>
          <div className="profile-card-group-title">Explainable Churn Drivers</div>
          <div className="drivers-list">
            {customer.churnDrivers.slice(0, 4).map((drv, i) => {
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
        
        {/* Demographics & Billing details */}
        <div>
          <div className="profile-card-group-title">Account Demographics & Financials</div>
          <div className="profile-meta-grid">
            <div className="meta-item">
              <div className="meta-label">Contract Term</div>
              <div className="meta-value">{customer.contract}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Payment Method</div>
              <div className="meta-value">{customer.paymentMethod}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Tenure Status</div>
              <div className="meta-value">{customer.tenure} months</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Monthly Charge</div>
              <div className="meta-value">${customer.monthlyCharges.toFixed(2)}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Partner & Dependents</div>
              <div className="meta-value">{`Partner: ${customer.partner} / Dependents: ${customer.dependents}`}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Senior Citizen</div>
              <div className="meta-value">{customer.seniorCitizen}</div>
            </div>
          </div>
        </div>
        
        {/* Subscribed Services Pills */}
        <div>
          <div className="profile-card-group-title">Subscribed Products & Services</div>
          <div className="service-pill-grid">
            {services.map((srv, i) => {
              let isActive = false;
              let displayValue = srv.label;

              if (srv.complexVal) {
                const val = customer[srv.key];
                isActive = (val !== 'No');
                if (isActive) displayValue = `${srv.label}: ${val}`;
              } else {
                isActive = (customer[srv.key] === 'Yes');
              }

              return (
                <span key={i} className={`service-pill ${isActive ? 'active' : 'inactive'}`}>
                  {isActive ? checkIcon : crossIcon}
                  <span>{displayValue}</span>
                </span>
              );
            })}
          </div>
        </div>
        
        {/* AI call script playbook */}
        <div className="ai-retention-box" style={{ marginTop: 0 }}>
          <div className="ai-header">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            <span>Automated Agent Call Script Generator</span>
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
  );
}
