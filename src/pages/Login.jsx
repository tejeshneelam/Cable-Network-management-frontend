// src/pages/Login.jsx
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Auth.css';
import { AuthContext } from '../AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ phone: '', setupBoxId: '', password: '' });
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5001/api/login', formData);
      // server should return token, role, name (make sure your backend does this)
      const userData = {
        token: res.data.token,
        role: res.data.role,
        name: res.data.name || res.data.username || res.data.phone
      };
      login(userData); // update context + persist
      // redirect to role page
      if (userData.role === 'admin') navigate('/admin');
      else if (userData.role === 'lco') navigate('/lco');
      else navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleLogin} className="auth-form">
        <h2>Login</h2>
        <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
        <input type="text" name="setupBoxId" placeholder="Setup Box ID" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit" className="submit-btn">Login</button>
        <p className="switch-mode">
          Don't have an account? <span onClick={() => navigate('/signup')}>Sign Up</span>
        </p>
      </form>
    </div>
  );
};

export default Login;
