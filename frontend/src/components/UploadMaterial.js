import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UploadMaterial = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    subject: 'OOP',
    type: 'Lecture Note',
    link: ''
  });

  const { title, subject, type, link } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpload = (e) => {
    e.preventDefault();

    
    let finalLink = link;
    if (!link.match(/^https?:\/\//i)) {
        finalLink = 'https://' + link;
    }

    
    const newResource = {
      id: Date.now(), 
      title,
      subject,
      type,
      link: finalLink 
    };

    
    const existingResources = JSON.parse(localStorage.getItem('uploadedResources')) || [];

    
    localStorage.setItem('uploadedResources', JSON.stringify([...existingResources, newResource]));

    alert('Material Uploaded Successfully!');
    navigate('/resources'); 
  };

  return (
    <div className="dashboard-wrapper">
      <div className="upload-card">
        
        <div className="dash-header">
          <h2>📤 Upload New Material</h2>
          <p>Share notes and past papers with other students.</p>
        </div>

        <form onSubmit={handleUpload}>
          
          <div className="form-group">
            <label>Title (Ex: 2023 Past Paper)</label>
            <input 
              type="text" 
              name="title" 
              value={title} 
              onChange={onChange} 
              placeholder="Enter title..." 
              required 
            />
          </div>

          <div className="form-group">
            <label>Select Module (Subject)</label>
            <select name="subject" value={subject} onChange={onChange}>
              <option value="OOP">OOP (Object Oriented Programming)</option>
              <option value="AIML">AIML (AI & Machine Learning)</option>
              <option value="DDD">DDD (Distributed Systems)</option>
              <option value="SE">SE (Software Engineering)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Resource Type</label>
            <select name="type" value={type} onChange={onChange}>
              <option value="Lecture Note">Lecture Note</option>
              <option value="Past Paper">Past Paper</option>
              <option value="Assignment">Assignment</option>
            </select>
          </div>

          <div className="form-group">
            <label>Google Drive / PDF Link</label>
            <input 
              type="text" 
              name="link" 
              value={link} 
              onChange={onChange} 
              placeholder="Paste your link here (Ex: www.drive.google.com/...)" 
              required 
            />
          </div>

          <button type="submit" className="upload-btn">Upload Now 🚀</button>

        </form>
      </div>
    </div>
  );
};

export default UploadMaterial;