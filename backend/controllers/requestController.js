import Request from '../models/Request.js';

export const getRequests = async (req, res) => {
  try {
    // Return requests made by user, or requests made for user's donations
    const requests = await Request.find({ requesterId: req.user.id }).populate('donationId');
    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createRequest = async (req, res) => {
  try {
    req.body.requesterId = req.user.id;
    // Check if request already exists
    const exists = await Request.findOne({ donationId: req.body.donationId, requesterId: req.user.id });
    if (exists) {
      return res.status(400).json({ success: false, message: 'You have already requested this item' });
    }
    const request = await Request.create(req.body);
    res.status(201).json({ success: true, data: request });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
