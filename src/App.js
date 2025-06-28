import React, { useState } from 'react';
import PhoneInput from './components/PhoneInput';
import SMSChart from './components/SMSChart';
import './App.css';

function App() {
  const [smsSummary, setSmsSummary] = useState(null);

  return (
    <div className="app-container">
      <h1>📩 SMS Analyzer</h1>
      <PhoneInput onAnalyze={setSmsSummary} />
      {smsSummary && (
        <div className="chart-container">
          <SMSChart summary={smsSummary} />
        </div>
      )}
    </div>
  );
}

export default App;
