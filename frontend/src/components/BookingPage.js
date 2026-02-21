import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; 
import axios from 'axios';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate(); 
  const [activeTab, setActiveTab] = useState(location.state?.initialTab || 'halls');
  
  const [isAdmin, setIsAdmin] = useState(false);

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAddHallModal, setShowAddHallModal] = useState(false);
  const [selectedHall, setSelectedHall] = useState(null);

  const [halls, setHalls] = useState([]);
  const [allBookings, setAllBookings] = useState([]); 
  
  const [bookingData, setBookingData] = useState({ date: '', time: '', reason: '' });
  const [newHallData, setNewHallData] = useState({ name: '', capacity: '', ac: false, image: '🏫' });

  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminStatus);

    const savedHalls = localStorage.getItem('availableHalls');
    
    if (savedHalls) {
      setHalls(JSON.parse(savedHalls)); 
    } else {
      const defaultHalls = [
        { id: "65c3b1234567890123456781", name: "Lecture Hall A", capacity: "200 Students", ac: true, image: "🏢" },
        { id: "65c3b1234567890123456782", name: "Lecture Hall B", capacity: "100 Students", ac: false, image: "🏫" },
        { id: "65c3b1234567890123456783", name: "Computer Lab 01", capacity: "50 PCs", ac: true, image: "💻" },
      ];
      setHalls(defaultHalls);
      localStorage.setItem('availableHalls', JSON.stringify(defaultHalls));
    }

    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/bookings', {
        headers: { 'x-auth-token': token }
      });

      
      const adminStatus = localStorage.getItem('isAdmin') === 'true';
      const currentUserId = localStorage.getItem('userId'); 

      if (adminStatus) {
        
        setAllBookings(res.data);
      } else {
        
        const myOwnBookings = res.data.filter(booking => 
          booking.user && (booking.user._id === currentUserId || booking.user === currentUserId)
        );
        setAllBookings(myOwnBookings);
      }

    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const openBookingModal = (hall) => {
    setSelectedHall(hall);
    setShowBookingModal(true);
  };

  const handleBookSubmit = async (e) => {
    e.preventDefault();

    const startDateTime = new Date(`${bookingData.date}T${bookingData.time}`);
    const endDateTime = new Date(startDateTime.getTime() + 2 * 60 * 60 * 1000); 

    const payload = {
      resource: selectedHall.id,
      startTime: startDateTime.toISOString(),
      endTime: endDateTime.toISOString(),
      reason: bookingData.reason
    };

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/bookings', payload, {
        headers: { 'x-auth-token': token }
      });

      alert(`Successfully Requested ${selectedHall.name}! Waiting for Admin Approval ⏳`);
      setShowBookingModal(false);
      setBookingData({ date: '', time: '', reason: '' });
      fetchBookings(); 
      setActiveTab('my-bookings');
    } catch (err) {
      console.error("Full Error:", err);
      const errorMsg = err.response?.data?.message || err.response?.data?.msg || err.message;
      alert(`System Error: ${errorMsg}`);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status: newStatus }, {
        headers: { 'x-auth-token': token }
      });
      alert(`Booking has been ${newStatus}! ✅`);
      fetchBookings(); 
    } catch (err) {
      console.error("Full Error:", err);
      const errorMsg = err.response?.data?.message || err.response?.data?.msg || err.message;
      alert(`System Error: ${errorMsg}`);
    }
  };

  const handleAddHall = (e) => {
    e.preventDefault();
    const generateDummyId = () => '65c' + Math.floor(Math.random() * 1000000000000000000).toString(16).padStart(21, '0');
    
    const newHall = {
      id: generateDummyId(),
      name: newHallData.name,
      capacity: newHallData.capacity + " Students",
      ac: newHallData.ac,
      image: newHallData.image
    };

    const updatedHalls = [...halls, newHall];
    setHalls(updatedHalls);
    localStorage.setItem('availableHalls', JSON.stringify(updatedHalls));

    alert("New Hall Added Successfully!");
    setShowAddHallModal(false);
    setNewHallData({ name: '', capacity: '', ac: false, image: '🏫' });
  };

  const handleDeleteHall = (id) => {
    if(window.confirm("Are you sure you want to DELETE this hall permanently?")) {
      const updatedHalls = halls.filter(h => h.id !== id);
      setHalls(updatedHalls);
      localStorage.setItem('availableHalls', JSON.stringify(updatedHalls));
    }
  };

  const getHallName = (resourceData) => {
    if (!resourceData) return "Lecture Hall";
    const searchId = typeof resourceData === 'object' ? (resourceData._id || resourceData.id) : resourceData;
    const hall = halls.find(h => String(h.id) === String(searchId));
    return hall ? hall.name : "Lecture Hall";
  };

  return (
    <div className="dashboard-wrapper">
      <div style={{ display: 'flex', flexDirection: 'column', width: '900px', maxWidth: '100%' }}>
        
        <div>
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            &larr; Back to Dashboard
          </button>
        </div>

        <div className="booking-container" style={{ width: '100%' }}>
          
          <div className="booking-header">
            <h2>📅 Lecture Hall Booking</h2>
            <div className="header-actions">
               {isAdmin && (
                  <button className="add-hall-btn" onClick={() => setShowAddHallModal(true)}>
                    + Add Hall (Admin)
                  </button>
               )}
            </div>
          </div>

          <div className="booking-tabs-row">
              <button 
                className={activeTab === 'halls' ? 'tab-btn active' : 'tab-btn'}
                onClick={() => setActiveTab('halls')}
              >
                Available Halls
              </button>
              <button 
                className={activeTab === 'my-bookings' ? 'tab-btn active' : 'tab-btn'}
                onClick={() => setActiveTab('my-bookings')}
              >
                {isAdmin ? "All Requests (Admin)" : "My Bookings"}
              </button>
          </div>

          {activeTab === 'halls' && (
            <div className="halls-grid">
              {halls.map((hall) => (
                <div key={hall.id} className="hall-card">
                  
                  {isAdmin && (
                    <button className="card-delete-btn" onClick={() => handleDeleteHall(hall.id)} title="Delete Hall">
                      ✕
                    </button>
                  )}

                  <div className="hall-icon">{hall.image}</div>
                  <h3>{hall.name}</h3>
                  <p>Capacity: {hall.capacity}</p>
                  <div className="badges">
                    {hall.ac ? <span className="badge ac">AC</span> : <span className="badge non-ac">Non-AC</span>}
                    <span className="badge available">Available</span>
                  </div>
                  <button className="book-btn" onClick={() => openBookingModal(hall)}>Book Now</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'my-bookings' && (
            <div className="my-bookings-list">
              {allBookings.length > 0 ? (
                allBookings.map((booking) => (
                  <div key={booking._id} className="booking-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #ddd' }}>
                    
                    <div className="b-left">
                      <h3 style={{ margin: '0 0 5px 0' }}>{getHallName(booking.resource)}</h3>
                      <p style={{ margin: '0 0 5px 0' }}>📅 {new Date(booking.startTime).toLocaleDateString()} | ⏰ {new Date(booking.startTime).toLocaleTimeString()}</p>
                      <small style={{ color: '#555' }}>Reason: {booking.reason}</small><br/>
                      <small style={{ color: '#007bff', fontWeight: 'bold' }}>👤 Requested by: {booking.user?.name || "Student"}</small>
                    </div>
                    
                    <div className="b-right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                      <span style={{ 
                        padding: '5px 10px', borderRadius: '5px', fontSize: '12px', fontWeight: 'bold',
                        backgroundColor: booking.status === 'pending' ? '#ffc107' : booking.status === 'approved' ? '#28a745' : '#dc3545',
                        color: booking.status === 'pending' ? '#000' : '#fff'
                      }}>
                        {booking.status.toUpperCase()}
                      </span>

                      {isAdmin && booking.status === 'pending' && (
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button onClick={() => handleStatusUpdate(booking._id, 'approved')} style={{ padding: '5px 10px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                            Approve ✅
                          </button>
                          <button onClick={() => handleStatusUpdate(booking._id, 'rejected')} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                            Reject ❌
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-data" style={{ textAlign: 'center', padding: '20px' }}><p>No bookings found.</p></div>
              )}
            </div>
          )}

          {showBookingModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h3>Book {selectedHall?.name}</h3>
                <form onSubmit={handleBookSubmit}>
                  <div className="form-group">
                    <label>Date</label>
                    <input type="date" required onChange={(e) => setBookingData({...bookingData, date: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Start Time</label>
                    <input type="time" required onChange={(e) => setBookingData({...bookingData, time: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Reason</label>
                    <input type="text" placeholder="Ex: Batch Meeting" required onChange={(e) => setBookingData({...bookingData, reason: e.target.value})} />
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="cancel-btn" onClick={() => setShowBookingModal(false)}>Cancel</button>
                    <button type="submit" className="confirm-btn">Confirm Request</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {showAddHallModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h3>🏗️ Add New Lecture Hall</h3>
                <form onSubmit={handleAddHall}>
                  <div className="form-group">
                    <label>Hall Name</label>
                    <input type="text" placeholder="Ex: New Auditorium" required value={newHallData.name} onChange={(e) => setNewHallData({...newHallData, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Capacity (Number)</label>
                    <input type="number" placeholder="Ex: 150" required value={newHallData.capacity} onChange={(e) => setNewHallData({...newHallData, capacity: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Features</label>
                    <select value={newHallData.ac ? 'true' : 'false'} onChange={(e) => setNewHallData({...newHallData, ac: e.target.value === 'true'})}>
                      <option value="true">AC Available</option>
                      <option value="false">Non-AC</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Select Icon</label>
                    <select value={newHallData.image} onChange={(e) => setNewHallData({...newHallData, image: e.target.value})}>
                      <option value="🏫">🏫 School/Hall</option>
                      <option value="🏢">🏢 Building</option>
                      <option value="💻">💻 Lab</option>
                      <option value="🎤">🎤 Auditorium</option>
                    </select>
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="cancel-btn" onClick={() => setShowAddHallModal(false)}>Close</button>
                    <button type="submit" className="confirm-btn">Add Hall</button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default BookingPage;