const express = require('express');
const router = express.Router();
const Gig = require('../models/Gig');
const { protect } = require('../middleware/auth');

// GET all gigs with search
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    let query = { status: 'open' };
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const gigs = await Gig.find(query)
      .populate('ownerId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new gig
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, budget } = req.body;
    
    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.userId
    });
    
    const populatedGig = await Gig.findById(gig._id).populate('ownerId', 'name email');
    
    res.status(201).json(populatedGig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single gig details
router.get('/:id', async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate('ownerId', 'name email');
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    
    res.json(gig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET user's own gigs
router.get('/user/my-gigs', protect, async (req, res) => {
  try {
    const gigs = await Gig.find({ ownerId: req.userId })
      .sort({ createdAt: -1 });
    
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
