const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const User = require('../models/User');
const auth = require('../middleware/auth'); 

require('dotenv').config(); 

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS  
  }
});

// --- 1. REGISTER ROUTE ---
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });
    
    const token = crypto.randomBytes(32).toString('hex');
    user = new User({
      name,
      email,
      password,
      role: 'student',
      verificationToken: token,
      isVerified: false 
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    await user.save();
    
    const verificationLink = `http://localhost:5000/api/users/verify/${token}`;

    const mailOptions = {
      from: '"SmartCampus Support" <noreply@smartcampus.com>',
      to: email,
      subject: '✅ Action Required: Verify Your Email Address',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1); border: 1px solid #eaeaea;">
          
          <div style="background: linear-gradient(135deg, #5b64c8 0%, #8352a8 100%); padding: 40px 20px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 28px; font-weight: bold; margin: 0;">Welcome to SmartCampus!</h1>
            <p style="color: #ffffff; font-size: 16px; margin: 10px 0 0 0; opacity: 0.9;">Just one more step to get started</p>
          </div>
          
          <div style="padding: 40px; color: #4a4a4a; line-height: 1.6;">
            <h2 style="font-size: 22px; font-weight: bold; color: #333333; margin-top: 0; margin-bottom: 20px;">Hello ${name}!</h2>
            
            <p style="font-size: 16px; margin-bottom: 15px;">Thank you for registering with SmartCampus. We're excited to have you on board!</p>
            
            <p style="font-size: 16px; margin-bottom: 30px;">To complete your registration and activate your account, please verify your email address by clicking the button below:</p>
            
            <div style="text-align: center; margin: 35px 0;">
              <a href="${verificationLink}" style="background-color: #7b58a9; color: #ffffff !important; padding: 14px 35px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px; display: inline-block;">✅ Verify Email Address</a>
            </div>
            
            <div style="border-top: 1px solid #eaeaea; margin: 30px 0;"></div>
            
            <p style="font-size: 14px; text-align: center; color: #777777;">
              Need help? Contact support at <a href="mailto:madhusanka.path@gmail.com" style="color: #5b64c8; text-decoration: none; font-weight: bold;">madhusanka.path@gmail.com</a>
            </p>
          </div>
        </div>
      `
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) return res.status(500).json({ msg: 'Error sending email.' });
      res.json({ msg: 'Registration Successful! Check email to verify. 📧' });
    });

  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// --- 2. VERIFY ROUTE ---
router.get('/verify/:token', async (req, res) => {
  try {
    const user = await User.findOne({ verificationToken: req.params.token });
    if (!user) return res.status(400).send('Invalid Token');
    user.isVerified = true;
    user.verificationToken = undefined; 
    await user.save();
    res.redirect('http://localhost:3000/login'); 
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// --- 3. LOGIN ROUTE ---
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });
    if (!user.isVerified) return res.status(400).json({ msg: 'Please verify your email first! 🔒' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

    const payload = { user: { id: user.id, role: user.role } };
    jwt.sign(payload, 'mysecrettoken', { expiresIn: 360000 }, (err, token) => {
      if (err) throw err;
      
      res.json({ token, user: { id: user.id, role: user.role, name: user.name, profilePic: user.profilePic } });
    });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// --- 4. GET USER PROFILE ---
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -verificationToken');
    res.json(user);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// --- 5. UPDATE USER PROFILE ---
router.put('/profile', auth, async (req, res) => {
  const { name, password, profilePic } = req.body;
  try {
    let user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });
    if (name) user.name = name; 
    if (profilePic) user.profilePic = profilePic;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }
    await user.save();
    res.json({ msg: 'Profile updated! ✅', user: { name: user.name, email: user.email, profilePic: user.profilePic } });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;