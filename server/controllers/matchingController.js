import { getTopMatches } from '../services/matchingService.js';
import Donation from '../models/Donation.js';
import User from '../models/User.js';

export const getRecommendations = async (req, res, next) => {
  try {
    const donationId = req.body.donationId;
    const donation = await Donation.findById(donationId).populate('donor', 'reliabilityScore profile');
    if (!donation) return res.status(404).json({ success: false, message: 'Donation not found' });

    const ngos = await User.find({ role: 'ngo', isVerified: true }).lean();
    const matches = getTopMatches(donation, ngos);

    res.json({ success: true, data: matches });
  } catch (error) {
    next(error);
  }
};
