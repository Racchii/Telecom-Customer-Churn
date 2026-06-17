import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function DashboardView({ customers, theme }) {
  const chartRiskRef = useRef(null);
  const chartContractRef = useRef(null);
  const chartDriversRef = useRef(null);
  const chartInternetRef = useRef(null);

  const riskChartInstance = useRef(null);
  const contractChartInstance = useRef(null);
  const driversChartInstance = useRef(null);
  const internetChartInstance = useRef(null);

  useEffect(() => {
    if (customers.length === 0) return;

    const isLight = theme === 'light';
    const textColor = isLight ? '#475569' : '#f3f4f6';
    const textMuted = isLight ? '#64748b' : '#9ca3af';
    const gridColor = isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.05)';
    const chartBorderColor = isLight ? '#ffffff' : 'rgba(18, 25, 41, 0.8)';

    // ----------------------------------------------------
    // Chart 1: Risk Tier Distribution
    // ----------------------------------------------------
    const tiers = { Low: 0, Medium: 0, High: 0 };
    customers.forEach(c => {
      if (tiers[c.churnTier] !== undefined) tiers[c.churnTier]++;
    });

    if (riskChartInstance.current) riskChartInstance.current.destroy();
    if (chartRiskRef.current) {
      riskChartInstance.current = new Chart(chartRiskRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Low Risk (0-34%)', 'Medium Risk (35-69%)', 'High Risk (70-100%)'],
          datasets: [{
            data: [tiers.Low, tiers.Medium, tiers.High],
            backgroundColor: ['#10b981', '#f59e0b', '#f43f5e'],
            borderColor: chartBorderColor,
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: textColor, font: { family: 'Inter', size: 11 } }
            }
          }
        }
      });
    }

    // ----------------------------------------------------
    // Chart 2: Churn Probability by Contract Term
    // ----------------------------------------------------
    const contractData = {
      'Month-to-month': { sum: 0, count: 0 },
      'One year': { sum: 0, count: 0 },
      'Two year': { sum: 0, count: 0 }
    };
    customers.forEach(c => {
      if (contractData[c.contract]) {
        contractData[c.contract].sum += c.churnProbability;
        contractData[c.contract].count++;
      }
    });

    const labelsContract = Object.keys(contractData);
    const avgsContract = labelsContract.map(k => {
      const item = contractData[k];
      return item.count > 0 ? Math.round((item.sum / item.count) * 100) : 0;
    });

    if (contractChartInstance.current) contractChartInstance.current.destroy();
    if (chartContractRef.current) {
      contractChartInstance.current = new Chart(chartContractRef.current, {
        type: 'bar',
        data: {
          labels: labelsContract,
          datasets: [{
            label: 'Avg Churn Prob (%)',
            data: avgsContract,
            backgroundColor: ['rgba(244, 63, 94, 0.85)', 'rgba(245, 158, 11, 0.85)', 'rgba(16, 185, 129, 0.85)'],
            borderColor: ['#f43f5e', '#f59e0b', '#10b981'],
            borderWidth: 1.5,
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              grid: { color: gridColor },
              ticks: { color: textMuted, font: { family: 'Inter' } },
              max: 100
            },
            x: {
              grid: { display: false },
              ticks: { color: textMuted, font: { family: 'Inter' } }
            }
          }
        }
      });
    }

    // ----------------------------------------------------
    // Chart 3: Churn Rate by Internet Type
    // ----------------------------------------------------
    const internetData = {
      'Fiber optic': { sum: 0, count: 0 },
      'DSL': { sum: 0, count: 0 },
      'No': { sum: 0, count: 0 }
    };
    customers.forEach(c => {
      if (internetData[c.internetService]) {
        internetData[c.internetService].sum += c.churnProbability;
        internetData[c.internetService].count++;
      }
    });

    const labelsInternet = ['Fiber optic', 'DSL', 'No Internet'];
    const avgsInternet = ['Fiber optic', 'DSL', 'No'].map(k => {
      const item = internetData[k];
      return item.count > 0 ? Math.round((item.sum / item.count) * 100) : 0;
    });

    if (internetChartInstance.current) internetChartInstance.current.destroy();
    if (chartInternetRef.current) {
      internetChartInstance.current = new Chart(chartInternetRef.current, {
        type: 'bar',
        data: {
          labels: labelsInternet,
          datasets: [{
            label: 'Avg Churn Prob (%)',
            data: avgsInternet,
            backgroundColor: ['rgba(6, 182, 212, 0.85)', 'rgba(59, 130, 246, 0.85)', 'rgba(107, 114, 128, 0.85)'],
            borderColor: ['#06b6d4', '#3b82f6', '#6b7280'],
            borderWidth: 1.5,
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              grid: { color: gridColor },
              ticks: { color: textMuted, font: { family: 'Inter' } },
              max: 100
            },
            x: {
              grid: { display: false },
              ticks: { color: textMuted, font: { family: 'Inter' } }
            }
          }
        }
      });
    }

    // ----------------------------------------------------
    // Chart 4: Top Model Drivers (Horizontal Bar Chart)
    // ----------------------------------------------------
    const driversData = [
      { name: 'Month-to-month contract', impact: 1.25, color: '#f43f5e' },
      { name: 'Fiber optic connection', impact: 0.75, color: '#f43f5e' },
      { name: 'Electronic Check payment', impact: 0.40, color: 'rgba(244, 63, 94, 0.6)' },
      { name: 'Paperless Billing setup', impact: 0.25, color: 'rgba(244, 63, 94, 0.4)' },
      { name: 'Online Security plan', impact: -0.35, color: 'rgba(16, 185, 129, 0.4)' },
      { name: 'Premium Tech Support', impact: -0.45, color: 'rgba(16, 185, 129, 0.6)' },
      { name: 'Two year locked contract', impact: -1.65, color: '#10b981' }
    ];
    const sortedDrivers = [...driversData].sort((a, b) => a.impact - b.impact);

    if (driversChartInstance.current) driversChartInstance.current.destroy();
    if (chartDriversRef.current) {
      driversChartInstance.current = new Chart(chartDriversRef.current, {
        type: 'bar',
        data: {
          labels: sortedDrivers.map(d => d.name),
          datasets: [{
            data: sortedDrivers.map(d => d.impact),
            backgroundColor: sortedDrivers.map(d => d.color),
            borderWidth: 0,
            borderRadius: 4
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => `Model Coefficient Weight: ${ctx.parsed.x > 0 ? '+' : ''}${ctx.parsed.x.toFixed(2)}`
              }
            }
          },
          scales: {
            x: {
              grid: { color: gridColor },
              ticks: { color: textMuted, font: { family: 'Inter' } }
            },
            y: {
              grid: { display: false },
              ticks: { color: textColor, font: { family: 'Inter', size: 10 } }
            }
          }
        }
      });
    }

    // Clean up instances on unmount
    return () => {
      if (riskChartInstance.current) riskChartInstance.current.destroy();
      if (contractChartInstance.current) contractChartInstance.current.destroy();
      if (internetChartInstance.current) internetChartInstance.current.destroy();
      if (driversChartInstance.current) driversChartInstance.current.destroy();
    };
  }, [customers, theme]);

  return (
    <section className="app-view active" id="view-dashboard-section">
      {/* Primary Charts */}
      <div className="chart-grid-primary">
        <div className="glass-card chart-card">
          <div className="chart-card-title">
            <span>Risk Tier Distribution</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Segmentation</span>
          </div>
          <div className="chart-container">
            <canvas ref={chartRiskRef}></canvas>
          </div>
        </div>
        
        <div className="glass-card chart-card">
          <div className="chart-card-title">
            <span>Average Churn Probability by Contract Term</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Contract Types</span>
          </div>
          <div className="chart-container">
            <canvas ref={chartContractRef}></canvas>
          </div>
        </div>
      </div>
      
      {/* Secondary Charts */}
      <div className="chart-grid-secondary">
        <div className="glass-card chart-card">
          <div className="chart-card-title">
            <span>Top Drivers of Customer Churn Risk</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Model Coefficients</span>
          </div>
          <div className="chart-container">
            <canvas ref={chartDriversRef}></canvas>
          </div>
        </div>
        
        <div className="glass-card chart-card">
          <div className="chart-card-title">
            <span>Churn Rate by Internet Type</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Product Services</span>
          </div>
          <div className="chart-container">
            <canvas ref={chartInternetRef}></canvas>
          </div>
        </div>
      </div>
    </section>
  );
}
