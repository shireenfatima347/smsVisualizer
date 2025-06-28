import React, { useState } from 'react';
import SMSChartSection from './components/SMSChartSection';
import SMSInputAnalyzer from './components/SMSInputAnalyzer';
import './App.css';

function App() {
  const [leftAnalyzed, setLeftAnalyzed] = useState(false);
  const [rightAnalyzed, setRightAnalyzed] = useState(false);

  return (
    <div className="outer-wrapper">
      <div className="main-card">
        {/* LEFT SECTION */}
        <div className="half-panel left">
          <h2 className="left-title">📊 SMS Chart Analyzer</h2>
          <SMSChartSection onAnalyze={() => setLeftAnalyzed(true)} />
          {!leftAnalyzed && (
            <div className="floating-info-box">
              <h3>ℹ️ How it works</h3>
              <ol>
                <li>Enter a phone number to fetch message data.</li>
                <li>View categorized SMS chart below.</li>
              </ol>
              <button className="action-btn" onClick={() => setLeftAnalyzed(true)}>
                Mark as Seen
              </button>
            </div>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="half-panel right">
          <h2 className="right-title">📩 SMS Type Predictor</h2>
          <SMSInputAnalyzer onAnalyze={() => setRightAnalyzed(true)} />
          {!rightAnalyzed && (
            <div className="floating-info-box">
              <h3>📝 Instructions</h3>
              <ol>
                <li>Paste a single SMS message.</li>
                <li>Click "Analyze" to get type (Spam, OTP, etc.).</li>
              </ol>
              <button className="action-btn" onClick={() => setRightAnalyzed(true)}>
                Got It
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
