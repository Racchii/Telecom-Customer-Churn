import React, { useState, useEffect } from 'react';
import { getCustomers } from './data/mockDatabase';
import DashboardView from './components/DashboardView';
import DirectoryView from './components/DirectoryView';
import SimulatorView from './components/SimulatorView';
import BatchView from './components/BatchView';
import CustomerModal from './components/CustomerModal';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [customers, setCustomers] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('tele-risk-theme') || 'dark';
  });

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tele-risk-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Executive KPI stats
  const [kpis, setKpis] = useState({
    activeAccounts: 0,
    churnRate: '0.0%',
    highRiskCount: 0,
    revenueRisk: '$0'
  });

  // Load database on mount
  useEffect(() => {
    const list = getCustomers();
    setCustomers(list);
  }, []);

  // Recalculate KPIs when customer dataset changes
  useEffect(() => {
    if (customers.length === 0) return;

    const total = customers.length;
    let sumProbability = 0;
    let highRiskCount = 0;
    let monthlyRevenueAtRisk = 0;

    customers.forEach(c => {
      sumProbability += c.churnProbability;
      if (c.churnTier === 'High') {
        highRiskCount++;
      }
      monthlyRevenueAtRisk += c.monthlyCharges * c.churnProbability;
    });

    const avgChurnRate = (sumProbability / total) * 100;

    setKpis({
      activeAccounts: total,
      churnRate: `${avgChurnRate.toFixed(1)}%`,
      highRiskCount: highRiskCount,
      revenueRisk: `$${Math.round(monthlyRevenueAtRisk).toLocaleString()}`
    });
  }, [customers]);

  // Set the correct view text titles
  const getHeaderInfo = () => {
    switch (activeView) {
      case 'dashboard':
        return {
          title: 'Enterprise Churn Dashboard',
          subtitle: 'Real-time analytical insights and predictive machine learning models.'
        };
      case 'directory':
        return {
          title: 'Customer Directory',
          subtitle: 'Search, filter, and review individual subscriber health and risk cards.'
        };
      case 'simulator':
        return {
          title: 'What-If Churn Simulator',
          subtitle: 'Test pricing strategies, service configurations, and contract terms in a predictive ML sandbox.'
        };
      case 'batch':
        return {
          title: 'Batch Assessment Suite',
          subtitle: 'Upload customer csv telemetry files for large-scale retention predictions.'
        };
      default:
        return { title: 'TeleRisk AI', subtitle: 'Telecom customer analysis' };
    }
  };

  const headerInfo = getHeaderInfo();
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  // Fetch selected customer details for slide-over modal
  const selectedCustomer = customers.find(c => c.customerId === selectedCustomerId);

  // Callback to update a customer profile (e.g. from modal/sandbox changes)
  const handleUpdateCustomer = (updatedCustomer) => {
    setCustomers(prev => prev.map(c => c.customerId === updatedCustomer.customerId ? updatedCustomer : c));
  };

  return (
    <div className="app-container">

      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand-section">
          <div className="brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
              <path d="M12 2a10 10 0 0 1 10 10H12V2z" opacity="0.5"></path>
              <path d="M12 12L2.7 16.2" opacity="0.8"></path>
              <circle cx="12" cy="12" r="2" fill="white"></circle>
            </svg>
          </div>
          <div className="brand-title">TeleRisk AI</div>
        </div>

        <nav className="navigation-menu">
          <button
            className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveView('dashboard')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9"></rect>
              <rect x="14" y="3" width="7" height="5"></rect>
              <rect x="14" y="12" width="7" height="9"></rect>
              <rect x="3" y="16" width="7" height="5"></rect>
            </svg>
            Analytics Dashboard
          </button>

          <button
            className={`nav-item ${activeView === 'directory' ? 'active' : ''}`}
            onClick={() => setActiveView('directory')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            Customer Directory
          </button>

          <button
            className={`nav-item ${activeView === 'simulator' ? 'active' : ''}`}
            onClick={() => setActiveView('simulator')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
            What-If Simulator
          </button>

          <button
            className={`nav-item ${activeView === 'batch' ? 'active' : ''}`}
            onClick={() => setActiveView('batch')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
            Batch Churn Tool
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar">A</div>
          <div className="user-info">
            <div className="user-name">Rachit Deogirkar</div>

          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="main-content">
        <header className="header-section">
          <div className="header-title-group">
            <h1>{headerInfo.title}</h1>
            <p>{headerInfo.subtitle}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button
              className="btn-secondary"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              style={{
                padding: '0 0.75rem',
                height: '38px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                border: '1px solid var(--border-glass)'
              }}
            >
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            <div className="btn-secondary" id="system-time-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>{currentDate}</span>
            </div>
          </div>
        </header>

        {/* Global KPIs */}
        <section className="kpi-grid">
          <div className="glass-card kpi-card cyan">
            <div className="kpi-label">Active Telecom Accounts</div>
            <div className="kpi-value-container">
              <div className="kpi-value">{kpis.activeAccounts.toLocaleString()}</div>
              <div className="kpi-change positive">▲ 4.2%</div>
            </div>
          </div>
          <div className="glass-card kpi-card crimson">
            <div className="kpi-label">Average Churn Rate</div>
            <div className="kpi-value-container">
              <div className="kpi-value">{kpis.churnRate}</div>
              <div className="kpi-change negative">▼ 1.8%</div>
            </div>
          </div>
          <div className="glass-card kpi-card amber">
            <div className="kpi-label">High Risk Subscribers</div>
            <div className="kpi-value-container">
              <div className="kpi-value">{kpis.highRiskCount.toLocaleString()}</div>
              <div className="kpi-change negative">▼ 5.4%</div>
            </div>
          </div>
          <div className="glass-card kpi-card emerald">
            <div className="kpi-label">Monthly Revenue At Risk</div>
            <div className="kpi-value-container">
              <div className="kpi-value">{kpis.revenueRisk}</div>
              <div className="kpi-change positive">▲ $1,280</div>
            </div>
          </div>
        </section>

        {/* Active Child Views */}
        <div style={{ display: 'contents' }}>
          {activeView === 'dashboard' && (
            <DashboardView customers={customers} theme={theme} />
          )}
          {activeView === 'directory' && (
            <DirectoryView
              customers={customers}
              onSelectCustomer={setSelectedCustomerId}
            />
          )}
          {activeView === 'simulator' && (
            <SimulatorView />
          )}
          {activeView === 'batch' && (
            <BatchView />
          )}
        </div>
      </main>

      {/* Slide-over Detailed Panel */}
      <CustomerModal
        customer={selectedCustomer}
        onClose={() => setSelectedCustomerId(null)}
        onUpdateCustomer={handleUpdateCustomer}
      />
    </div>
  );
}
