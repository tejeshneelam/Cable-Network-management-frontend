// src/AuthContext.js
import React, { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // restore user on app load (single 'user' key is preferred)
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
        return;
      } catch (e) {
        console.warn('Failed to parse stored user, clearing it.', e);
        localStorage.removeItem('user');
      }
    }

    // fallback: if code previously stored token/role/name separately
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('name');
    if (token && role) {
      const u = { token, role, name };
      setUser(u);
      localStorage.setItem('user', JSON.stringify(u));
    }
  }, []);

  // login: store unified 'user' object + keep legacy keys for compatibility
  const login = useCallback((userData) => {
    setUser(userData);
    try {
      localStorage.setItem('user', JSON.stringify(userData));
      if (userData.token) localStorage.setItem('token', userData.token);
      if (userData.role) localStorage.setItem('role', userData.role);
      if (userData.name) localStorage.setItem('name', userData.name);
    } catch (e) {
      console.error('Failed to persist user to localStorage', e);
    }
  }, []);

  // logout: remove everything
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
