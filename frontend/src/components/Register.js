import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { name, email, password, confirmPassword } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault(); 
    console.log("🖱️ Sign Up Button Clicked!"); 

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    
    setIsLoading(true);
    console.log("📤 Sending Data to Backend:", { name, email, password });

    try {
      const res = await axios.post('http://localhost:5000/api/users/register', {
        name,
        email,
        password
      });

      console.log("✅ Response Received:", res.data);
      alert(res.data.msg); // "Registration Successful"
      
      setIsLoading(false); 
      navigate('/login');

    } catch (err) {
      console.error("❌ Registration Error:", err);
      setIsLoading(false); 
      
      if (err.response && err.response.data) {
        alert("Error: " + err.response.data.msg); // Backend Error
      } else {
        alert("Server Error! Is the backend running?");
      }
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <div className="register-image-side"></div>
        <div className="register-form-side">
          <h2 className="reg-title">Sign Up</h2>
          
          <form onSubmit={handleRegister}>
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" name="name" value={name} onChange={onChange} required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" value={email} onChange={onChange} required />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" name="password" value={password} onChange={onChange} required />
            </div>
            <div className="input-group">
              <label>Repeat Password</label>
              <input type="password" name="confirmPassword" value={confirmPassword} onChange={onChange} required />
            </div>

            <div className="form-footer">
              
              <button 
                type="submit" 
                className="reg-btn" 
                disabled={isLoading}
                style={{ opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}
              >
                {isLoading ? 'Registering...' : 'Sign Up'}
              </button>
              
              <Link to="/login" className="signin-link">Sign in &rarr;</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;