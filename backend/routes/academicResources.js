const express = require('express');
const router = express.Router();
const AcademicResource = require('../models/AcademicResource');


router.post('/', async (req, res) => {
  try {
    const newResource = new AcademicResource(req.body);
    const savedResource = await newResource.save();
    res.status(201).json(savedResource);
  } catch (err) {
    res.status(500).json(err);
  }
});


router.get('/', async (req, res) => {
  try {
    const resources = await AcademicResource.find();
    res.status(200).json(resources);
  } catch (err) {
    res.status(500).json(err);
  }
});


router.delete('/:id', async (req, res) => {
  try {
    await AcademicResource.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted Successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;