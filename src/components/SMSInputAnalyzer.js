import React, { useState } from 'react';

const SMSInputAnalyzer = ({ onAnalyze }) => {
  const [sms, setSms] = useState('');
  const [result, setResult] = useState('');

  const handleAnalyze = () => {
    if (!sms) return;
    const lower = sms.toLowerCase();
    if (lower.includes('otp')) setResult('OTP');
    else if (lower.includes('job') || lower.includes('interview')) setResult('Professional');
    else if (lower.includes('offer') || lower.includes('sale')) setResult('Promotion');
    else if (lower.includes('win') || lower.includes('lottery')) setResult('Spam');
    else setResult('Personal');
    onAnalyze();
  };

  return (
    <div>
      <textarea
        rows="5"
        placeholder="Enter your SMS message"
        value={sms}
        onChange={(e) => setSms(e.target.value)}
        style={{ width: '100%', padding: '8px' }}
      />
      <button onClick={handleAnalyze} className="action-btn">Analyze</button>
      {result && <h3>Predicted Type: {result}</h3>}
    </div>
  );
};

export default SMSInputAnalyzer;
