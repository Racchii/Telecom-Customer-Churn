import React, { useState } from 'react';

export default function DirectoryView({ customers, onSelectCustomer }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [contractFilter, setContractFilter] = useState('ALL');
  const [internetFilter, setInternetFilter] = useState('ALL');

  // Filter logic
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.customerId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRisk = riskFilter === 'ALL' || c.churnTier === riskFilter;
    const matchesContract = contractFilter === 'ALL' || c.contract === contractFilter;
    const matchesInternet = internetFilter === 'ALL' || c.internetService === internetFilter;

    return matchesSearch && matchesRisk && matchesContract && matchesInternet;
  });

  return (
    <section className="app-view active" id="view-directory-section">
      {/* Filters Header Bar */}
      <div className="filter-bar">
        <div className="search-input-group">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            className="search-control" 
            placeholder="Search by name or customer ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <select 
          className="filter-select" 
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="ALL">All Risk Levels</option>
          <option value="High">🔴 High Churn Risk</option>
          <option value="Medium">🟡 Medium Churn Risk</option>
          <option value="Low">🟢 Low Churn Risk</option>
        </select>
        
        <select 
          className="filter-select"
          value={contractFilter}
          onChange={(e) => setContractFilter(e.target.value)}
        >
          <option value="ALL">All Contracts</option>
          <option value="Month-to-month">Month-to-month</option>
          <option value="One year">One year</option>
          <option value="Two year">Two year</option>
        </select>
        
        <select 
          className="filter-select"
          value={internetFilter}
          onChange={(e) => setInternetFilter(e.target.value)}
        >
          <option value="ALL">All Internet Types</option>
          <option value="Fiber optic">Fiber optic</option>
          <option value="DSL">DSL</option>
          <option value="No">No Internet</option>
        </select>
      </div>
      
      {/* Grid Table Container */}
      <div className="glass-card table-container" style={{ padding: 0 }}>
        <table className="directory-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Subscriber Name</th>
              <th>Contract Term</th>
              <th>Internet Service</th>
              <th>Tenure</th>
              <th>Monthly Charge</th>
              <th>Churn Risk</th>
              <th>Risk Level</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  No subscriber profiles found matching the filters.
                </td>
              </tr>
            ) : (
              filteredCustomers.map(c => {
                const probPercent = Math.round(c.churnProbability * 100);
                let badgeClass = 'low';
                if (c.churnTier === 'High') badgeClass = 'high';
                else if (c.churnTier === 'Medium') badgeClass = 'medium';

                return (
                  <tr key={c.customerId} onClick={() => onSelectCustomer(c.customerId)}>
                    <td style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                      {c.customerId}
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</td>
                    <td>{c.contract}</td>
                    <td>{c.internetService === 'No' ? 'None' : c.internetService}</td>
                    <td>{c.tenure} months</td>
                    <td>${c.monthlyCharges.toFixed(2)}</td>
                    <td style={{ fontWeight: 700 }}>{probPercent}%</td>
                    <td>
                      <span className={`badge ${badgeClass}`}>{c.churnTier}</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
