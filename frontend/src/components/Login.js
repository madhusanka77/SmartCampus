import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const { email, password } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', { email, password });
      
      localStorage.setItem('token', res.data.token);
      if (res.data.user && res.data.user.id) localStorage.setItem('userId', res.data.user.id);
      
      const loggedInName = res.data.user && res.data.user.name;
      localStorage.setItem('userName', loggedInName);

      
      const loggedInPic = res.data.user && res.data.user.profilePic 
                          ? res.data.user.profilePic 
                          : 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
      localStorage.setItem('profilePic', loggedInPic);

      
      window.dispatchEvent(new Event('userUpdated'));

      if (email === 'madhusanka.path@gmail.com') {
        localStorage.setItem('isAdmin', 'true'); 
        alert(`Welcome Admin ${loggedInName}! 👨‍💻`);
      } else {
        localStorage.removeItem('isAdmin'); 
        alert('Login Successful!');
      }
      navigate('/dashboard');
    } catch (err) {
      console.error("❌ Login Error:", err);
      if (err.response && err.response.data && err.response.data.msg) {
        const errorMsg = err.response.data.msg;
        if (errorMsg.toLowerCase().includes('verify')) {
          alert("⚠️ Account Not Verified! Check your email.");
        } else {
          alert("❌ Login Failed: " + errorMsg);
        }
      } else {
        alert("🔌 Server Error!");
      }
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <div className="register-image-side"></div>
        <div className="register-form-side">
          <h2 className="reg-title">Sign In</h2>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" value={email} onChange={onChange} required placeholder="email@example.com" />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" name="password" value={password} onChange={onChange} required placeholder="********" />
            </div>
            <div className="checkbox-group">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <div className="form-footer" style={{ justifyContent: 'space-between' }}>
              <button type="submit" className="reg-btn">Log In</button>
              <Link to="/register" className="signin-link">Create an account &rarr;</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;