
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Components
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import BookingPage from './components/BookingPage';
import ResourceList from './components/ResourceList';
import UploadMaterial from './components/UploadMaterial';
import Profile from './components/Profile';

// --- Navbar & Content Wrapper ---
const AppContent = () => {
  const isLoggedIn = localStorage.getItem('token');

  const [userName, setUserName] = useState(
    localStorage.getItem('userName') || ''
  );

  const [profilePic, setProfilePic] = useState(
    localStorage.getItem('profilePic') ||
    'https://cdn-icons-png.flaticon.com/512/149/149071.png'
  );

  useEffect(() => {
    const handleUserUpdate = () => {
      setUserName(localStorage.getItem('userName') || '');
      setProfilePic(
        localStorage.getItem('profilePic') ||
        'https://cdn-icons-png.flaticon.com/512/149/149071.png'
      );
    };

    window.addEventListener('userUpdated', handleUserUpdate);

    return () => {
      window.removeEventListener('userUpdated', handleUserUpdate);
    };
  }, []);

  // --- Logout Handler ---
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('userName');
      localStorage.removeItem('userId');
      localStorage.removeItem('isAdmin');
      localStorage.removeItem('profilePic');

      window.location.href = '/';
    }
  };

  return (
    <div className="app">

      {/* --- GLOBAL NAVBAR --- */}
      <nav className="navbar">

        <Link to="/" className="nav-logo">
          <h1 style={{ color: 'white', margin: 0 }}>
            SmartCampus
          </h1>
        </Link>

        <div
          className="nav-right"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}
        >

          <Link to="/" className="nav-link">
            Home
          </Link>

          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>

              <Link to="/profile" className="nav-link">
                My Profile
              </Link>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginLeft: '15px',
                  borderLeft: '1px solid #555',
                  paddingLeft: '15px'
                }}
              >

                <img
                  src={profilePic}
                  alt="User Avatar"
                  style={{
                    width: '35px',
                    height: '35px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    marginRight: '10px',
                    border: '2px solid #d946ef'
                  }}
                />

                <span
                  style={{
                    color: '#ffc107',
                    fontWeight: 'bold',
                    marginRight: '15px'
                  }}
                >
                  👋 Hello, {userName}
                </span>

                <button
                  onClick={handleLogout}
                  style={{
                    background: 'transparent',
                    border: '1px solid #ef4444',
                    color: '#ef4444',
                    padding: '5px 15px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '13px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = '#ef4444';
                    e.target.style.color = 'white';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#ef4444';
                  }}
                >
                  Logout
                </button>

              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>

              <Link to="/register">
                <button className="nav-register-btn">
                  Get Started
                </button>
              </Link>
            </>
          )}

        </div>
      </nav>

      {/* --- PAGE ROUTES --- */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bookings" element={<BookingPage />} />
        <Route path="/resources" element={<ResourceList />} />
        <Route path="/upload" element={<UploadMaterial />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

    </div>
  );
};

// --- Main App Component ---
const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
