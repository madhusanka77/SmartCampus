import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-wrapper">
      
      {/* --- 1. HERO SECTION --- */}
      <div className="hero-section">
        <div className="container">
          <div className="typing-container">
            <div className="typing-effect">Welcome to SmartCampus.</div>
          </div>
          <p className="hero-subtext">
            Your all-in-one platform for Lecture Scheduling, <br />
            Resource Sharing, and Academic Management.
          </p>
          <div className="hero-buttons">
            <Link to="/login">
              <button className="hero-start-btn">Login</button>
            </Link>
            <Link to="/register">
              <button className="hero-register-btn">Register Now</button>
            </Link>
          </div>
        </div>
      </div>

      {/* --- 2. FEATURES SECTION (Why Choose SmartCampus) --- */}
      <div className="features-container">
        <div className="container">
          <div className="features-header">
            <h2>Why Choose SmartCampus?</h2>
            <p>Everything you need to manage your university life efficiently.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="f-icon">🏛️</div>
              <h3>Smart Booking</h3>
              <p>Check available lecture halls and labs instantly. Book your slots hassle-free.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">📚</div>
              <h3>Resource Hub</h3>
              <p>Access lecture notes, past papers, and assignments for SE, OOP, AIML & more.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">🔒</div>
              <h3>Admin Control</h3>
              <p>Lecturers and Admins can manage resources, schedules, and materials securely.</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- 3. HOW IT WORKS SECTION --- */}
      <div className="features-container" style={{ paddingTop: '20px' }}> 
        <div className="container">
          <div className="features-header">
            <h2>How It Works?</h2>
            <p>Get started with SmartCampus in just 3 simple steps.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="f-icon">🔐</div>
              <h3>1. Register & Verify</h3>
              <p>Create your student or staff account and verify your email to get secure access to the system.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">🔍</div>
              <h3>2. Explore & Book</h3>
              <p>Browse through academic resources or check lecture hall availability in real-time.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">✅</div>
              <h3>3. Manage Effortlessly</h3>
              <p>Download your study materials, track your hall bookings, and manage your profile in one place.</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- 4. WHO IS THIS FOR SECTION --- */}
      <div className="features-container" style={{ paddingTop: '20px' }}> 
        <div className="container">
          <div className="features-header">
            <h2>Who is this for?</h2>
            <p>SmartCampus is built to make university life easier for everyone.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="f-icon">🎓</div>
              <h3>For Students</h3>
              <p>Access lecture notes, past papers, and easily book group study areas or lecture halls.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">👨‍🏫</div>
              <h3>For Lecturers</h3>
              <p>Upload course materials securely and manage hall reservations for your extra classes effortlessly.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">👨‍💻</div>
              <h3>For Admins</h3>
              <p>Maintain full control over academic resources, user verifications, and campus facility management.</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- 5. UPCOMING FEATURES SECTION  --- */}
      <div className="features-container" style={{ paddingTop: '20px', paddingBottom: '80px' }}> 
        <div className="container">
          <div className="features-header">
            <h2>Upcoming Features 🚀</h2>
            <p>Exciting new tools we are building to supercharge your campus experience.</p>
          </div>
          
          <div className="features-grid">
            {/* AI Assistant */}
            <div className="feature-card">
              <div className="f-icon">🤖</div>
              <h3>AI Study Assistant</h3>
              <p>Smart recommendations for your subjects, instant answers to your questions, and automated study guides.</p>
            </div>

            {/* Mobile App */}
            <div className="feature-card">
              <div className="f-icon">📱</div>
              <h3>Mobile App</h3>
              <p>Access SmartCampus on the go with our fully featured upcoming iOS and Android applications.</p>
            </div>

            {/* Smart Notifications */}
            <div className="feature-card">
              <div className="f-icon">🔔</div>
              <h3>Smart Notifications</h3>
              <p>Get instant SMS and Email alerts for booking approvals, new lecture notes, and upcoming exams.</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- 6. FOOTER (Dark Vibe) --- */}
      <footer className="dark-footer">
        <div className="container footer-content">
          
          <div className="footer-col">
            <h3>SmartCampus</h3>
            <p>Empowering students and lecturers with seamless academic management tools.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>📍 Smart campus</p>
            <p>📧 madhusanka.path@gmail.com</p>
            <p>📞 +94 77 980 7466</p>
          </div>

        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 SmartCampus. All Rights Reserved.</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;