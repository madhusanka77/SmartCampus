import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);

  // --- 🔒 SECURITY CHECK (User Validation) ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert("Please Login First to Access the Dashboard! 🔒");
      navigate('/login');
    }

    const adminStatus = localStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminStatus);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    alert("Logged Out Successfully! 👋");
    
    navigate('/');
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        
        {/* Back Button එක */}
        <button 
          onClick={() => navigate('/')}
          style={{
            background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer',
            display: 'flex', alignItems: 'center', fontSize: '14px', fontWeight: 'bold',
            padding: '0', marginBottom: '20px', transition: 'color 0.3s'
          }}
          onMouseOver={(e) => e.target.style.color = '#d946ef'}
          onMouseOut={(e) => e.target.style.color = '#6b7280'}
        >
          &larr; Back to Home
        </button>

        <div className="dash-header">
          <h2>🎓 Student Dashboard</h2>
          <p>Welcome back! Select a service to continue.</p>
        </div>

        <div className="dash-grid">
          
          {/* View Lecture Halls */}
          <Link to="/bookings" state={{ initialTab: 'halls' }} className="dash-item">
            <div className="dash-icon">🏛️</div>
            <h3>View Lecture Halls</h3>
            <p>Check availability & book halls</p>
          </Link>

          {/* My Bookings */}
          <Link to="/bookings" state={{ initialTab: 'my-bookings' }} className="dash-item">
            <div className="dash-icon">📅</div>
            <h3>My Bookings</h3>
            <p>Manage your reservations</p>
          </Link>

          {/* Past Papers & Notes */}
          <Link to="/resources" className="dash-item">
            <div className="dash-icon">📚</div>
            <h3>Past Papers & Notes</h3>
            <p>Download study materials</p>
          </Link>

          {/* --- ADMIN ONLY SECTION --- */}
          {/* Upload Material Button (Only visible if isAdmin is true) */}
          {isAdmin && (
            <Link to="/upload" className="dash-item admin-item">
              <div className="dash-icon">📤</div>
              <h3>Upload Material</h3>
              <p>For Admins & Lecturers</p>
            </Link>
          )}

        </div>

        <div className="dash-footer">
          <button onClick={handleLogout} className="logout-btn">
            Log Out
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;