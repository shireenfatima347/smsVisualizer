import React, { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend);

const SMSChartSection = ({ onAnalyze }) => {
  const [phone, setPhone] = useState('');
  const [chartData, setChartData] = useState(null);

  const dummyAnalyze = () => {
    if (!phone) return;

    // Generate pseudo-dynamic data based on the phone number
    // This is just for demonstration; replace with real API if needed
    const digits = phone.replace(/\D/g, '').split(''); // get numeric digits
    const data = [0, 0, 0, 0]; // Spam, OTP, Promotion, Personal

    digits.forEach((d, i) => {
      data[i % 4] += parseInt(d, 10);
    });

    setChartData({
      labels: ['Spam', 'OTP', 'Promotion', 'Personal'],
      datasets: [
        {
          label: 'SMS Types',
          data,
          backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#8bc34a'],
        },
      ],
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
      <button onClick={dummyAnalyze} className="action-btn">
        Analyze
      </button>

      {chartData && (
        <div style={{ marginTop: '20px' }}>
          <h4>Chart for {phone}</h4>
          <Pie data={chartData} />
        </div>
      )}
    </div>
  );
};

export default SMSChartSection;
