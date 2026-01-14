const express = require('express');
const router = express.Router();
const Bid = require('../models/Bid');
const Gig = require('../models/Gig');
const { protect } = require('../middleware/auth');

// POST submit a bid
router.post('/', protect, async (req, res) => {
  try {
    const { gigId, message, price } = req.body;
    
    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    
    if (gig.status !== 'open') {
      return res.status(400).json({ message: 'This gig is no longer accepting bids' });
    }
    
    if (gig.ownerId.toString() === req.userId) {
      return res.status(400).json({ message: 'You cannot bid on your own gig' });
    }
    
    // Check if user already bid
    const existingBid = await Bid.findOne({ gigId, freelancerId: req.userId });
    if (existingBid) {
      return res.status(400).json({ message: 'You have already bid on this gig' });
    }
    
    const bid = await Bid.create({
      gigId,
      freelancerId: req.userId,
      message,
      price
    });
    
    const populatedBid = await Bid.findById(bid._id)
      .populate('freelancerId', 'name email')
      .populate('gigId', 'title');
    
    res.status(201).json(populatedBid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET all bids for a specific gig (Owner only)
router.get('/:gigId', protect, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    
    if (gig.ownerId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized to view bids' });
    }
    
    const bids = await Bid.find({ gigId: req.params.gigId })
      .populate('freelancerId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(bids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET user's own bids
router.get('/user/my-bids', protect, async (req, res) => {
  try {
    const bids = await Bid.find({ freelancerId: req.userId })
      .populate('gigId', 'title budget status')
      .sort({ createdAt: -1 });
    
    res.json(bids);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
