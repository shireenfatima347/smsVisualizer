import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PhoneChart = () => {
  const [phone, setPhone] = useState('');
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simulated API data per number
  const fakeDatabase = {
    '12345': [
      { type: 'Spam' }, { type: 'OTP' }, { type: 'Personal' }, { type: 'Spam' }
    ],
    '67890': [
      { type: 'OTP' }, { type: 'OTP' }, { type: 'Professional' }, { type: 'Personal' }
    ]
  };

  const processData = (messages) => {
    const counts = { Spam: 0, OTP: 0, Personal: 0, Professional: 0 };
    messages.forEach(msg => counts[msg.type]++);
    return {
      labels: Object.keys(counts),
      datasets: [{
        label: 'Message Type Count',
        data: Object.values(counts),
        backgroundColor: ['#f87171', '#60a5fa', '#34d399', '#fbbf24']
      }]
    };
  };

  useEffect(() => {
    if (!phone) return;
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const data = fakeDatabase[phone] || [];
      setChartData(processData(data));
      setLoading(false);
    }, 500);

  }, [phone]);

  return (
    <div style={{ padding: 20 }}>
      <h2>SMS Chart by Phone Number</h2>
      <input
        type="text"
        placeholder="Enter phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: '8px', width: '200px' }}
      />
      {loading && <p>Loading...</p>}
      {!loading && chartData && (
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' }}}} />
      )}
    </div>
  );
};

export default PhoneChart;
