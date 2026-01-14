const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Gig = require('../models/Gig');
const Bid = require('../models/Bid');
const { protect } = require('../middleware/auth');

router.patch('/:bidId/hire', protect, async (req, res) => {
  const session = await mongoose.startSession();
  
  try {
    let result;
    
    await session.withTransaction(async () => {
      const bid = await Bid.findById(req.params.bidId)
        .session(session)
        .populate('gigId');
      
      if (!bid) throw new Error('Bid not found');
      
      const gig = await Gig.findOne({
        _id: bid.gigId._id,
        ownerId: req.userId,
        status: 'open'
      }).session(session);
      
      if (!gig) throw new Error('Gig not available or unauthorized');
      
      // Update gig status
      gig.status = 'assigned';
      await gig.save({ session });
      
      // Update hired bid
      bid.status = 'hired';
      await bid.save({ session });
      
      // Reject all other bids
      await Bid.updateMany(
        { gigId: gig._id, _id: { $ne: bid._id } },
        { $set: { status: 'rejected' } },
        { session }
      );
      
      result = { gig, bid };
    });
    
    // Emit socket event (after transaction commits)
    const io = req.app.get('io');
    const userSockets = req.app.get('userSockets');
    const freelancerSocketId = userSockets.get(result.bid.freelancerId.toString());
    
    if (freelancerSocketId) {
      io.to(freelancerSocketId).emit('hired', {
        gigTitle: result.gig.title,
        gigId: result.gig._id
      });
    }
    
    res.json({ message: 'Freelancer hired successfully', gig: result.gig });
  } catch (error) {
    res.status(400).json({ message: error.message });
  } finally {
    session.endSession();
  }
});

module.exports = router;
