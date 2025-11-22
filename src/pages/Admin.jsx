import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Admin.css';

const Admin = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h2>Admin Dashboard - Neelam’s Communication</h2>
        <button className="admin-login-btn" onClick={() => navigate('/login')}>Login</button>
      </header>

      <div className="admin-cards">
        {[
          { label: "Total Connections", value: "1,240" },
          { label: "Total STBs", value: "980" },
          { label: "Total Amount Collected", value: "₹2,45,000" },
          { label: "Number of LCOs", value: "12" },
          { label: "Cable Connections", value: "800" },
          { label: "Internet Connections", value: "440" }
        ].map((item, index) => (
          <div className="admin-card" key={index}>
            <h3>{item.label}</h3>
            <p>{item.value}</p>
          </div>
        ))}
      </div>

      <section className="payment-section">
        <h3>Recent Payments</h3>
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>STB ID</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Ravi Kumar</td><td>STB2345</td><td>₹399</td><td>2025-07-01</td></tr>
            <tr><td>Sneha Patel</td><td>STB2390</td><td>₹599</td><td>2025-07-01</td></tr>
            <tr><td>Ganesh Rao</td><td>STB1002</td><td>₹199</td><td>2025-06-30</td></tr>
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Admin;
