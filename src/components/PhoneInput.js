import React, { useState } from 'react';

function categorizeByPhone(phone) {
  const summary = {
    Spam: 0,
    OTP: 0,
    Promotional: 0,
    Professional: 0,
    Personal: 0,
    Uncategorized: 0,
  };

  // Logic based on number pattern
  const firstDigit = phone[0];
  const lastDigit = phone[phone.length - 1];
  const sumDigits = phone.split('').reduce((acc, d) => acc + parseInt(d), 0);

  if (["9", "8", "7"].includes(firstDigit)) {
    summary.OTP += 3;
    summary.Promotional += 2;
    summary.Professional += 1;
  }

  if (["0", "1", "2"].includes(lastDigit)) {
    summary.Spam += 3;
  }

  if (sumDigits % 2 === 0) {
    summary.Personal += 2;
  } else {
    summary.Professional += 2;
  }

  if (parseInt(phone.slice(3, 5)) % 3 === 0) {
    summary.Promotional += 2;
  }

  // Add a fallback in case all are 0
  if (Object.values(summary).every((val) => val === 0)) {
    summary.Uncategorized = 1;
  }

  return summary;
}

function PhoneInput({ onAnalyze }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleAnalyze = () => {
    if (!/^\d{10}$/.test(phone)) {
      setError("❌ Invalid phone number. Please enter a valid 10-digit number.");
      return;
    }

    setError('');

    const summary = categorizeByPhone(phone);
    onAnalyze(summary);
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <label htmlFor="phone">📱 Enter Phone Number:</label><br />
      <input
        id="phone"
        type="text"
        placeholder="e.g. 9876543210"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: '8px', width: '200px', marginRight: '10px' }}
      />
      <button onClick={handleAnalyze}>Analyze SMS</button>
      {error && <p style={{ color: 'red', marginTop: '5px' }}>{error}</p>}
    </div>
  );
}

export default PhoneInput;
