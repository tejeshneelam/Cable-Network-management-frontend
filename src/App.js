// App.js
import React, { useContext, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CableInternet from './pages/CableInternet';
import Admin from './pages/Admin';
import Lco from './pages/Lco';
import { AuthContext } from './AuthContext';

// Protected route wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!allowedRoles.includes(user.role)) {
    // redirect to correct role page
    if (user.role === 'admin') return <Navigate to="/admin" />;
    if (user.role === 'lco') return <Navigate to="/lco" />;
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  const { login } = useContext(AuthContext);

  // On refresh, restore user from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('name');
    if (token && role && name) {
      login({ token, role, name });
    }
  }, [login]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/internet" element={<CableInternet />} />

        {/* Role-based protected routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lco"
          element={
            <ProtectedRoute allowedRoles={['lco']}>
              <Lco />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
