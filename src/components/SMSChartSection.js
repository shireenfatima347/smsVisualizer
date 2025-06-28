import React, { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend);

const SMSChartSection = ({ onAnalyze }) => {
  const [phone, setPhone] = useState('');
  const [chartData, setChartData] = useState(null);

  const dummyAnalyze = () => {
    if (!phone) return;
    setChartData({
      labels: ['Spam', 'OTP', 'Promotion', 'Personal'],
      datasets: [{
        label: 'SMS Types',
        data: [6, 4, 5, 10],
        backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#8bc34a'],
      }]
    });
    onAnalyze();
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
      />
      <button onClick={dummyAnalyze} className="action-btn">Analyze</button>
      {chartData && <Pie data={chartData} />}
    </div>
  );
};

export default SMSChartSection;

