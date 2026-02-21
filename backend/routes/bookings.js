const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Resource = require('../models/Resource');
const auth = require('../middleware/auth'); 


// 1. CREATE BOOKING

router.post('/', auth, async (req, res) => {
  try {
    const { resource, startTime, endTime, reason } = req.body;
    
    const userId = req.user ? (req.user.id || req.user._id) : null;

    if (!userId) {
      return res.status(400).json({ message: "Auth Error: Cannot find user ID in token." });
    }

    if (new Date(startTime) >= new Date(endTime)) {
      return res.status(400).json({ message: "End time must be after start time" });
    }

    const newBooking = new Booking({
      resource,
      user: userId,
      startTime,
      endTime,
      reason,
      status: 'pending'
    });

    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);

  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});


// 2. GET ALL BOOKINGS

router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find()
      
      .populate('user', 'name email')
      .sort({ createdAt: -1 }); 
      
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json(err);
  }
});


// 3. UPDATE STATUS (ADMIN ONLY)

router.put('/:id/status', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access Denied: Admins only.' });
    }

    const { status } = req.body; 

    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: status },
      { new: true }
    ).populate('user', 'name email'); 

    if (!updatedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({ message: `Booking status updated to ${status}! ✅`, booking: updatedBooking });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;