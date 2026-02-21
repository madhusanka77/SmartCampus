import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 

const ResourceList = () => {
  const navigate = useNavigate(); 
  const [selectedSubject, setSelectedSubject] = useState('OOP');
  const [selectedType, setSelectedType] = useState('Lecture Note');
  const [allResources, setAllResources] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false); 

  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminStatus);

    const staticData = [
      { id: 1, subject: "SE", type: "Past Paper", title: "Software Engineering Final Exam", link: "https://web.cs.wpi.edu/~kfisler/Courses/CS3733/Lectures/b00final.pdf" },
      { id: 2, subject: "OOP", type: "Past Paper", title: "OOP Comprehensive Question Bank", link: "https://dscet.ac.in/questionbank/it/oops%20qb.pdf" },
      { id: 3, subject: "AIML", type: "Past Paper", title: "AI & Machine Learning Model Paper", link: "https://vtu.ac.in/pdf/QP/1BAIA103.pdf" },
      { id: 4, subject: "DDD", type: "Past Paper", title: "Database Design Sample Exam", link: "https://www.nccedu.com/wp-content/uploads/2024/04/DBAS-sample-exam-MS.pdf" },
      { id: 5, subject: "OOP", type: "Lecture Note", title: "Introduction to OOP", link: "#" },
      { id: 6, subject: "AIML", type: "Lecture Note", title: "Neural Networks Basics", link: "#" }
    ];

    const uploadedData = JSON.parse(localStorage.getItem('uploadedResources')) || [];
    
    
    const deletedIds = JSON.parse(localStorage.getItem('deletedResourceIds')) || [];

    
    const combinedData = [...staticData, ...uploadedData];
    const visibleResources = combinedData.filter(item => !deletedIds.includes(item.id));

    setAllResources(visibleResources);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this file permanently?")) {
      
      
      const updatedList = allResources.filter((item) => item.id !== id);
      setAllResources(updatedList);

      
      const uploadedData = JSON.parse(localStorage.getItem('uploadedResources')) || [];
      const isUploaded = uploadedData.some(item => item.id === id);

      if (isUploaded) {
        
        const newUploadedData = uploadedData.filter((item) => item.id !== id);
        localStorage.setItem('uploadedResources', JSON.stringify(newUploadedData));
      } else {
        
        const deletedIds = JSON.parse(localStorage.getItem('deletedResourceIds')) || [];
        if (!deletedIds.includes(id)) {
          deletedIds.push(id);
          localStorage.setItem('deletedResourceIds', JSON.stringify(deletedIds));
        }
      }
    }
  };

  const filteredResources = allResources.filter(
    (item) => item.subject === selectedSubject && item.type === selectedType
  );

  return (
    <div className="dashboard-wrapper">
      
      <div style={{ display: 'flex', flexDirection: 'column', width: '1000px', maxWidth: '100%' }}>
        
        <div>
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            &larr; Back to Dashboard
          </button>
        </div>

        <div className="resource-page-container" style={{ width: '100%' }}>
          
          <div className="filter-menu-card">
            <div className="filter-header-row">
              <h2>🔎 Filter Resources</h2>
            </div>
            
            <div className="filter-columns">
              <div className="filter-col">
                <h4>SUBJECTS</h4>
                <ul>
                  {['OOP', 'AIML', 'DDD', 'SE'].map((sub) => (
                    <li 
                      key={sub} 
                      className={selectedSubject === sub ? 'active-filter' : ''}
                      onClick={() => setSelectedSubject(sub)}
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="filter-col">
                <h4>RESOURCE TYPE</h4>
                <ul>
                  {['Lecture Note', 'Past Paper', 'Assignment'].map((type) => (
                    <li 
                      key={type} 
                      className={selectedType === type ? 'active-filter' : ''}
                      onClick={() => setSelectedType(type)}
                    >
                      {type}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="filter-col info-col">
                <h4>SELECTED VIEW</h4>
                <div className="selection-preview">
                  <span className="big-text">{selectedSubject}</span>
                  <span className="small-text">{selectedType}s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results List */}
          <div className="resource-results">
            {filteredResources.length > 0 ? (
              filteredResources.map((item) => (
                <div key={item.id} className="resource-item">
                  <div className="res-icon">
                    {item.type === "Past Paper" ? "📄" : item.type === "Assignment" ? "📝" : "📘"}
                  </div>
                  
                  <div className="res-info">
                    <h3>{item.title}</h3>
                    <p>{item.subject} - <span>{item.type}</span></p>
                  </div>

                  <div className="action-buttons">
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      <button className="download-btn">Download ⬇</button>
                    </a>

                    {isAdmin && (
                      <button 
                        className="delete-btn" 
                        onClick={() => handleDelete(item.id)}
                        style={{ marginLeft: '10px' }}
                        title="Delete Resource"
                      >
                        🗑️
                      </button>
                    )}
                  </div>

                </div>
              ))
            ) : (
              <div className="no-data">
                <p>No {selectedType}s found for {selectedSubject} yet.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResourceList;