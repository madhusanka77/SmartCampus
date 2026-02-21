import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate(); 
  const [userData, setUserData] = useState({ name: '', email: '' });
  const [newName, setNewName] = useState('');
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const [profilePic, setProfilePic] = useState('https://cdn-icons-png.flaticon.com/512/149/149071.png');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const res = await axios.get('http://localhost:5000/api/users/profile', {
          headers: { 'x-auth-token': token }
        });
        
        setUserData({ name: res.data.name, email: res.data.email });
        setNewName(res.data.name);
        
        if(res.data.profilePic) {
          setProfilePic(res.data.profilePic);
        }
      } catch (err) {
        console.error('Error fetching profile', err);
      }
    };
    fetchProfile();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB Limit
        setMessage('❌ Image size should be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    if (newPassword && newPassword !== confirmPassword) {
      setMessage('❌ Passwords do not match!');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      const payload = { name: newName, profilePic: profilePic };
      if (newPassword) {
        payload.password = newPassword; 
      }

      const res = await axios.put('http://localhost:5000/api/users/profile', 
        payload,
        { headers: { 'x-auth-token': token } }
      );
      
      setMessage('✅ ' + res.data.msg);
      setUserData({ ...userData, name: res.data.user.name });
      
      localStorage.setItem('userName', res.data.user.name);
      localStorage.setItem('profilePic', res.data.user.profilePic); 
      window.dispatchEvent(new Event('userUpdated')); 
      
      setNewPassword('');
      setConfirmPassword('');
      
    } catch (err) {
      setMessage('❌ Update failed. Please try again.');
    }
  };

  const wrapperStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '20px' };
  const cardStyle = { backgroundColor: '#ffffff', padding: '40px', borderRadius: '16px', width: '100%', maxWidth: '500px', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)', borderTop: '6px solid #d946ef', textAlign: 'left', fontFamily: "'Poppins', sans-serif" };
  const labelStyle = { display: 'block', color: '#4b5563', fontWeight: '600', marginBottom: '8px', fontSize: '0.95rem' };
  const inputStyle = { width: '100%', padding: '12px 15px', border: '1.5px solid #e5e7eb', borderRadius: '10px', fontSize: '1rem', boxSizing: 'border-box', marginBottom: '20px', backgroundColor: '#fafafa', color: '#333', outline: 'none', transition: 'border-color 0.3s' };
  const btnStyle = { width: '100%', padding: '14px', border: 'none', borderRadius: '10px', background: 'linear-gradient(90deg, #d946ef, #8b5cf6)', color: 'white', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(217, 70, 239, 0.35)', transition: 'transform 0.2s', marginTop: '10px' };

  const avatarContainerStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '25px' };
  const avatarStyle = { width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #d946ef', boxShadow: '0 4px 10px rgba(217, 70, 239, 0.2)', marginBottom: '10px', backgroundColor: '#f3f4f6' };
  const uploadLabelStyle = { cursor: 'pointer', color: '#d946ef', fontSize: '13px', fontWeight: 'bold', textDecoration: 'none', background: 'rgba(217, 70, 239, 0.1)', padding: '5px 15px', borderRadius: '20px', transition: 'all 0.3s' };

  return (
    <div style={wrapperStyle}>
      <div style={cardStyle}>
        
        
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

        <h2 style={{ marginTop: 0, marginBottom: '25px', color: '#1f2937', fontSize: '1.8rem', fontWeight: '700', textAlign: 'center' }}>
          My Profile
        </h2>

        <div style={avatarContainerStyle}>
          <img src={profilePic} alt="Profile" style={avatarStyle} />
          
          <input 
            type="file" 
            id="profileImageUpload" 
            accept="image/*" 
            onChange={handleImageChange} 
            style={{ display: 'none' }} 
          />
          <label htmlFor="profileImageUpload" style={uploadLabelStyle}>
            📷 Change Photo
          </label>
        </div>
        
        {message && (
          <div style={{ 
            padding: '10px', marginBottom: '20px', borderRadius: '8px', fontWeight: 'bold', textAlign: 'center',
            backgroundColor: message.includes('❌') ? '#fee2e2' : '#dcfce7',
            color: message.includes('❌') ? '#dc2626' : '#166534'
          }}>
            {message}
          </div>
        )}
        
        <div style={{ backgroundColor: '#f9fafb', padding: '15px', borderRadius: '10px', marginBottom: '25px', borderLeft: '4px solid #d946ef' }}>
          <p style={{ margin: 0, color: '#374151', fontSize: '14px' }}>
            <strong style={{ color: '#111827' }}>Registered Email:</strong><br/>
            {userData.email} <span style={{ color: '#6b7280', fontSize: '12px', display: 'block', marginTop: '3px' }}>(Cannot be changed)</span>
          </p>
        </div>

        <form onSubmit={handleUpdate}>
          <div>
            <label style={labelStyle}>Full Name</label>
            <input 
              type="text" 
              value={newName} 
              onChange={(e) => setNewName(e.target.value)} 
              required 
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#df4cf2'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0 25px' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
            <span style={{ padding: '0 10px', color: '#9ca3af', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Change Password</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
          </div>

          <div>
            <label style={labelStyle}>New Password</label>
            <input 
              type="password" 
              value={newPassword} 
              onChange={(e) => setNewPassword(e.target.value)} 
              placeholder="Leave blank to keep current password"
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#df4cf2'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div>
            <label style={labelStyle}>Confirm New Password</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              placeholder="Confirm new password"
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#df4cf2'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <button 
            type="submit" 
            style={btnStyle}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Update Profile
          </button>
        </form>

      </div>
    </div>
  );
};

export default Profile;