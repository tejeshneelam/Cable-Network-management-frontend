// src/pages/Lco.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Lco.css';

const Lco = () => {
  const [selectedArea, setSelectedArea] = useState('');
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    stbId: ''
  });

  const handleSubmit = () => {
    alert(`Customer ${customer.name} for area ${selectedArea} submitted.`);
    setCustomer({ name: '', phone: '', stbId: '' });
  };

  return (
    <div className="lco-dashboard">
      <header className="lco-header">
        <h1>Welcome LCO</h1>
        <p>Manage your customers and collections</p>
        <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
      </header>

      <div className="lco-section">
        <label>Choose Area:</label>
        <select value={selectedArea} onChange={(e) => setSelectedArea(e.target.value)}>
          <option value="">Select an Area</option>
          <option value="Main Street">Main Street</option>
          <option value="Park Road">Park Road</option>
          <option value="Gandhi Nagar">Gandhi Nagar</option>
          <option value="New Town">New Town</option>
        </select>
      </div>

      <div className="lco-section">
        <h3>Enter Customer Details</h3>
        <input
          type="text"
          placeholder="Customer Name"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
        />
        <input
          type="text"
          placeholder="STB ID"
          value={customer.stbId}
          onChange={(e) => setCustomer({ ...customer, stbId: e.target.value })}
        />
        <button onClick={handleSubmit}>Enter</button>
      </div>

      <div className="lco-buttons">
        <button className="action-btn">Pay Same as Last Month</button>
        <button className="action-btn">New Connection</button>
        <button className="action-btn">Complaints</button>
        <button className="action-btn">Channel Change Request</button>
        <button className="action-btn">Recharge History</button>
      </div>
    </div>
  );
};

export default Lco;
