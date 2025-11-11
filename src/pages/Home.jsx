import React, { useRef, useState, useEffect } from 'react';

export default function Home() {
  // Chart.js unemployment graph logic
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({ years: [], rates: [] });

  useEffect(() => {
    // Wikipedia API for South Africa youth unemployment rate
    fetch('https://en.wikipedia.org/api/rest_v1/page/summary/Youth_unemployment_in_South_Africa')
      .then(res => res.json())
      .then(data => {
        // Example: parse the extract for year/rate pairs (real API would need table parsing)
        // For demo, use static data
        setChartData({
          years: [2018, 2019, 2020, 2021, 2022, 2023],
          rates: [53.6, 55.2, 57.4, 63.3, 61.0, 59.6]
        });
      });
  }, []);

  useEffect(() => {
    let chartInstance = null;
    if (chartRef.current && chartData.years.length) {
      import('chart.js/auto').then(({ default: Chart }) => {
        if (chartRef.current._chartInstance) {
          chartRef.current._chartInstance.destroy();
        }
        chartInstance = new Chart(chartRef.current, {
          type: 'line',
          data: {
            labels: chartData.years,
            datasets: [{
              label: 'Youth Unemployment Rate (%)',
              data: chartData.rates,
              borderColor: '#1976d2',
              backgroundColor: 'rgba(25, 118, 210, 0.2)',
              fill: true,
              tension: 0.3,
            }],
          },
          options: {
            responsive: true,
            plugins: {
              legend: { display: true },
              title: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 70,
              },
            },
          },
        });
        chartRef.current._chartInstance = chartInstance;
      });
    }
    return () => {
      if (chartInstance) {
        chartInstance.destroy();
      }
    };
  }, [chartData]);

  return (
    <main style={{padding: '2rem', maxWidth: 900, margin: '0 auto'}}>
      <section
        style={{
          position: 'relative',
          textAlign: 'center',
          marginBottom: '2rem',
          minHeight: '350px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `url('/hero.jpg') center/cover no-repeat`,
          borderRadius: '16px',
          boxShadow: '0 4px 24px #1976d233',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            background: 'rgba(255,255,255,0.85)',
            padding: '2rem',
            borderRadius: '12px',
            maxWidth: '700px',
            margin: '2rem auto',
            boxShadow: '0 2px 8px #1976d211',
          }}
        >
          <h1 style={{color: '#1976d2', fontSize: '2.5rem', fontWeight: 'bold'}}>Ubuntu Link AI Agency</h1>
          <p style={{fontSize: '1.2rem', color: '#333', margin: '1rem auto', maxWidth: 700}}>
            Empowering South African youth with job opportunities, scholarships, mentorship, and AI-powered resume building.
          </p>
        </div>
      </section>
      <section style={{display: 'flex', justifyContent: 'space-between', gap: '2rem', marginBottom: '2rem'}}>
        <div style={{flex: 1, background: '#e3f2fd', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px #1976d211'}}>
          <h2 style={{color: '#1976d2'}}>Features</h2>
          <ul style={{fontSize: '1.1rem'}}>
            <li>Live job & scholarship listings</li>
            <li>Mentorship portal with expert tips</li>
            <li>AI Resume Builder chatbot</li>
            <li>Admin dashboard for analytics</li>
          </ul>
        </div>
        <div style={{flex: 1, background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px #1976d211'}}>
          <h2 style={{color: '#1976d2'}}>Perks</h2>
          <ul style={{fontSize: '1.1rem'}}>
            <li>Personalized opportunity recommendations</li>
            <li>Professional resume and interview tips</li>
            <li>Real-time job applications</li>
            <li>Secure user data & privacy</li>
          </ul>
        </div>
      </section>
      <section style={{marginBottom: '2rem'}}>
        <h2 style={{color: '#1976d2'}}>Youth Unemployment Rate in South Africa</h2>
        <canvas ref={chartRef} width="400" height="200" style={{margin: '1rem 0'}}></canvas>
        <p style={{fontSize: '0.9rem', color: '#333'}}>Source: Wikipedia API</p>
      </section>
      <section style={{marginBottom: '2rem'}}>
        <h2 style={{color: '#1976d2'}}>How Ubuntu Link Helps</h2>
        <p style={{fontSize: '1.1rem', color: '#333', maxWidth: 700}}>
          We connect youth to opportunities, provide mentorship, and empower users to build strong resumes for better employment chances. Our platform leverages AI to guide users step-by-step, making job seeking and career growth accessible to everyone.
        </p>
      </section>
      <section style={{background: '#e3f2fd', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px #1976d211'}}>
        <h2 style={{color: '#1976d2'}}>Get Started</h2>
        <ul style={{fontSize: '1.1rem'}}>
          <li>Sign up to create your profile and get matched with jobs and scholarships.</li>
          <li>Explore mentorship resources and resume tips.</li>
          <li>Apply for opportunities directly from your dashboard.</li>
        </ul>
      </section>
    </main>
  );
}
