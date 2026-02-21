import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AcademicResources = () => {
  const [materials, setMaterials] = useState([]);
  const [selectedModule, setSelectedModule] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  
  
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/academic');
      setMaterials(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this file?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:5000/api/academic/${id}`);
        alert("Deleted Successfully! 🗑️");
        
        setMaterials(materials.filter(item => item._id !== id));
      } catch (err) {
        alert("Error deleting item");
        console.error(err);
      }
    }
  };

  const filteredMaterials = materials.filter(item => {
    const moduleMatch = selectedModule === 'All' || item.subject === selectedModule;
    const typeMatch = selectedType === 'All' || item.type === selectedType;
    return moduleMatch && typeMatch;
  });

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>📚 Study Materials & Past Papers</h2>
      
      {/* Filters (Module & Type) */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
          {['All', 'OOP', 'DDD', 'PS', 'AIML'].map(mod => (
            <button key={mod} onClick={() => setSelectedModule(mod)} style={selectedModule === mod ? styles.activeModuleBtn : styles.moduleBtn}>{mod}</button>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          {['All', 'Past Paper', 'Lecture Note', 'Assignment'].map(type => (
            <button key={type} onClick={() => setSelectedType(type)} style={selectedType === type ? styles.activeTypeBtn : styles.typeBtn}>{type}</button>
          ))}
        </div>
      </div>

      <hr style={{ border: '0', borderTop: '1px solid #ddd', marginBottom: '20px' }}/>

      <div style={{ display: 'grid', gap: '20px' }}>
        {filteredMaterials.map((item) => (
          <div key={item._id} style={styles.card}>
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>{item.title}</h3>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ ...styles.tag, backgroundColor: '#007bff', color: 'white' }}>{item.subject}</span>
                <span style={{ ...styles.tag, backgroundColor: '#28a745', color: 'white' }}>{item.type}</span>
              </div>
              <p style={{ color: '#666', fontSize: '14px' }}>{item.description}</p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href={item.link} target="_blank" rel="noopener noreferrer" style={styles.downloadBtn}>
                📄 View
                </a>

                
                {userRole === 'admin' && (
                    <button 
                        onClick={() => handleDelete(item._id)} 
                        style={styles.deleteBtn}
                    >
                        🗑️ Delete
                    </button>
                )}
            </div>
          </div>
        ))}
        
        {filteredMaterials.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f8d7da', borderRadius: '10px', color: '#721c24' }}>
            No materials found.
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '20px',
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  tag: {
    fontSize: '12px',
    padding: '4px 8px',
    borderRadius: '5px',
    marginRight: '10px',
    fontWeight: 'bold'
  },
  downloadBtn: {
    textDecoration: 'none',
    backgroundColor: '#17a2b8',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '5px',
    fontSize: '14px',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  deleteBtn: { 
    backgroundColor: '#dc3545',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '5px',
    fontSize: '14px',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer'
  },
  moduleBtn: { padding: '8px 15px', border: '1px solid #007bff', backgroundColor: 'white', color: '#007bff', borderRadius: '20px', cursor: 'pointer' },
  activeModuleBtn: { padding: '8px 15px', border: '1px solid #007bff', backgroundColor: '#007bff', color: 'white', borderRadius: '20px', cursor: 'pointer' },
  typeBtn: { padding: '8px 15px', border: '1px solid #28a745', backgroundColor: 'white', color: '#28a745', borderRadius: '20px', cursor: 'pointer' },
  activeTypeBtn: { padding: '8px 15px', border: '1px solid #28a745', backgroundColor: '#28a745', color: 'white', borderRadius: '20px', cursor: 'pointer' }
};

export default AcademicResources;