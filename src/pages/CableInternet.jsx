
import React from 'react';
import '../styles/Home.css';

const CableInternet = () => {
  return (
    <div className="hero" style={{ minHeight: '100vh', padding: '2rem 1rem', background: 'linear-gradient(to right, #e6f0ff, #ffffff)' }}>
      <header className="header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#222' }}>Neelam's Communication Network</h1>
        <p style={{ fontSize: '1.1rem', color: '#444' }}>Choose your preferred service below</p>
      </header>

      <div className="card-container" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="card" style={cardStyle}>
          <h3 style={titleStyle}>Standard Cable</h3>
          <p style={priceStyle}>₹199/month</p>
          <ul style={ulStyle}>
            <li>100+ Channels</li>
            <li>Standard Add-ons</li>
            <li>Free Maintenance</li>
          </ul>
          <button style={buttonStyle}>Subscribe Now</button>
        </div>

        <div className="card" style={cardStyle}>
          <h3 style={titleStyle}>Internet Plan</h3>
          <p style={priceStyle}>₹399/month</p>
          <ul style={ulStyle}>
            <li>100 Mbps</li>
            <li>Unlimited Data</li>
            <li>24/7 Support</li>
          </ul>
          <button style={buttonStyle}>Subscribe Now</button>
        </div>

        <div className="card" style={cardStyle}>
          <h3 style={titleStyle}>Combo Plan</h3>
          <p style={priceStyle}>₹599/month</p>
          <ul style={ulStyle}>
            <li>All Cable Channels</li>
            <li>OTT Add-ons</li>
            <li>High-Speed Internet</li>
          </ul>
          <button style={buttonStyle}>Subscribe Now</button>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '12px',
  padding: '2rem',
  width: '280px',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  textAlign: 'center'
};

const titleStyle = {
  fontSize: '1.4rem',
  fontWeight: '600',
  marginBottom: '0.5rem'
};

const priceStyle = {
  fontSize: '1.2rem',
  fontWeight: '500',
  marginBottom: '1rem',
  color: '#333'
};

const ulStyle = {
  listStyle: 'none',
  padding: 0,
  marginBottom: '1.5rem',
  color: '#555',
  lineHeight: '1.6'
};

const buttonStyle = {
  backgroundColor: '#0051ff',
  color: '#fff',
  padding: '0.75rem 1.5rem',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'background 0.3s ease'
};

export default CableInternet;
