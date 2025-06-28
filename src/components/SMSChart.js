import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// Register everything
ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const SMSChart = ({ summary }) => {
  if (!summary) return <p style={{ color: 'white' }}>No data yet</p>;

  const labels = Object.keys(summary);
  const values = Object.values(summary);
  const total = values.reduce((a, b) => a + b, 0);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          '#ff6384', // Spam
          '#36a2eb', // OTP
          '#ffce56', // Promotional
          '#9c27b0', // Professional
          '#4caf50', // Personal
          '#9e9e9e', // Uncategorized
        ],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'white',
          font: {
            size: 18,
            weight: 'bold'
          }
        }
      },
      datalabels: {
        color: 'white',
        font: {
          size: 16,
          weight: 'bold'
        },
        formatter: (value) => {
          const percent = ((value / total) * 100).toFixed(1);
          return `${value} (${percent}%)`;
        },
        anchor: 'center',
        align: 'center'
      }
    },
    cutout: '55%'
  };

  return (
    <div style={{
      maxWidth: '650px',
      height: '500px',
      background: '#ffffff0f',
      padding: '20px',
      borderRadius: '20px',
      boxShadow: '0 0 25px rgba(0,0,0,0.4)',
      margin: 'auto',
      marginTop: '30px'
    }}>
      <h2 style={{ color: 'white', fontSize: '26px', marginBottom: '20px' }}>
        📊 SMS Category Summary
      </h2>
      <div style={{ height: '100%', position: 'relative' }}>
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default SMSChart;
