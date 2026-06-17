import React, { useState, useRef } from 'react';

// Vite's ?worker suffix creates a proper bundled Web Worker
import BatchWorker from '../workers/batchWorker.js?worker';

export default function BatchView() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [analyzedRecords, setAnalyzedRecords] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  const workerRef = useRef(null);

  // Drag listeners
  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    processFiles(e.dataTransfer.files);
  };

  const handleFileChange = (e) => {
    processFiles(e.target.files);
    // Reset input so same file can be re-uploaded
    e.target.value = '';
  };

  const processFiles = (files) => {
    if (files.length === 0) return;
    const file = files[0];
    if (!file.name.endsWith('.csv')) {
      alert('Please upload a valid spreadsheet file with a .csv extension!');
      return;
    }

    setFileName(file.name);
    setIsProcessing(true);
    setProgress(0);
    setAnalyzedRecords([]);

    const reader = new FileReader();
    reader.onload = (e) => {
      const csvText = e.target.result;
      runWorker(csvText);
    };
    reader.readAsText(file);
  };

  const runWorker = (csvText) => {
    // Terminate any previous worker
    if (workerRef.current) {
      workerRef.current.terminate();
    }

    const worker = new BatchWorker();
    workerRef.current = worker;

    worker.onmessage = (e) => {
      const { records, progress: pct, error } = e.data;

      if (error) {
        alert(error);
        setIsProcessing(false);
        worker.terminate();
        return;
      }

      if (typeof pct === 'number') {
        setProgress(pct);
        return;
      }

      if (records) {
        setAnalyzedRecords(records);
        setProgress(100);
        setIsProcessing(false);
        worker.terminate();
      }
    };

    worker.onerror = (err) => {
      console.error('Worker error:', err);
      alert('An unexpected error occurred while processing the file.');
      setIsProcessing(false);
      worker.terminate();
    };

    worker.postMessage({ csvText });
  };

  const exportBatchResults = () => {
    if (analyzedRecords.length === 0) {
      alert('No parsed records found to export!');
      return;
    }

    const headers = [
      'customerId', 'name', 'contract', 'internetService', 'tenure',
      'monthlyCharges', 'predictedChurnProbability', 'churnRiskTier'
    ];

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += headers.join(',') + '\n';

    analyzedRecords.forEach(c => {
      const row = [
        c.customerId,
        `"${c.name}"`,
        `"${c.contract}"`,
        `"${c.internetService}"`,
        c.tenure,
        c.monthlyCharges.toFixed(2),
        c.churnProbability.toFixed(2),
        c.churnTier
      ];
      csvContent += row.join(',') + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `telecom_churn_predictions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="app-view active" id="view-batch-section">
      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <h3 className="sim-panel-title">Batch Churn Assessment Suite</h3>

        {/* Upload zone */}
        <div
          className={`uploader-box ${isDragOver ? 'dragover' : ''} ${isProcessing ? 'processing' : ''}`}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !isProcessing && document.getElementById('csv-file-picker').click()}
          style={{ cursor: isProcessing ? 'not-allowed' : 'pointer' }}
        >
          <div className="uploader-icon">
            {isProcessing ? (
              /* Spinner while processing */
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                style={{ animation: 'spin 1s linear infinite' }}>
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 16 12 12 8 16"></polyline>
                <line x1="12" y1="12" x2="12" y2="21"></line>
                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path>
                <polyline points="16 16 12 12 8 16"></polyline>
              </svg>
            )}
          </div>

          {isProcessing ? (
            <>
              <div className="uploader-title">
                Analyzing {fileName}…
              </div>
              {/* Progress bar */}
              <div style={{
                width: '100%', maxWidth: '360px', margin: '0.75rem auto 0',
                background: 'var(--border-glass)', borderRadius: '999px',
                height: '6px', overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))',
                  borderRadius: '999px',
                  transition: 'width 0.3s ease'
                }} />
              </div>
              <div className="uploader-desc" style={{ marginTop: '0.5rem' }}>
                {progress}% complete — UI remains responsive
              </div>
            </>
          ) : (
            <>
              <div className="uploader-title">Drag &amp; Drop Customer CSV file</div>
              <div className="uploader-desc">
                Supported files: .csv (maximum 500 rows). Columns must match our telemetry parameters.
              </div>
            </>
          )}

          <input
            type="file"
            id="csv-file-picker"
            style={{ display: 'none' }}
            accept=".csv"
            onChange={handleFileChange}
          />

          {!isProcessing && (
            <span className="btn-primary" style={{ marginTop: '1rem' }}>Browse Workspace Files</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'center' }}>
          <a href="/sample-customers.csv" download className="btn-secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download CSV Template
          </a>
        </div>
      </div>

      {/* Results Table */}
      {analyzedRecords.length > 0 && (
        <div>
          <div className="batch-results-header">
            <div className="batch-results-title">Analyzed Records ({analyzedRecords.length})</div>
            <button className="btn-primary" onClick={exportBatchResults}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 16 12 21 7 16"></polyline>
                <line x1="12" y1="21" x2="12" y2="9"></line>
              </svg>
              Export Prediction Output CSV
            </button>
          </div>

          <div className="glass-card table-container" style={{ padding: 0 }}>
            <table className="directory-table">
              <thead>
                <tr>
                  <th>Row</th>
                  <th>Customer ID</th>
                  <th>Subscriber Name</th>
                  <th>Contract Term</th>
                  <th>Internet Type</th>
                  <th>Charges</th>
                  <th>Predicted Churn Probability</th>
                  <th>Risk Tier</th>
                </tr>
              </thead>
              <tbody>
                {analyzedRecords.map((c, idx) => {
                  const probPercent = Math.round(c.churnProbability * 100);
                  let badgeClass = 'low';
                  if (c.churnTier === 'High') badgeClass = 'high';
                  else if (c.churnTier === 'Medium') badgeClass = 'medium';

                  return (
                    <tr key={idx}>
                      <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        #{idx + 1}
                      </td>
                      <td style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                        {c.customerId}
                      </td>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</td>
                      <td>{c.contract}</td>
                      <td>{c.internetService === 'No' ? 'None' : c.internetService}</td>
                      <td>${c.monthlyCharges.toFixed(2)}</td>
                      <td style={{ fontWeight: 700 }}>{probPercent}%</td>
                      <td>
                        <span className={`badge ${badgeClass}`}>{c.churnTier}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
