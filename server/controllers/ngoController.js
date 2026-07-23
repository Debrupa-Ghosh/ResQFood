import User from '../models/User.js';
import Donation from '../models/Donation.js';

export const getAllNgos = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const ngos = await User.find({ role: 'ngo', isVerified: true })
      .select('-password')
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    const total = await User.countDocuments({ role: 'ngo', isVerified: true });
    res.json({ success: true, count: ngos.length, total, data: ngos });
  } catch (error) {
    next(error);
  }
};

export const getNgo = async (req, res, next) => {
  try {
    const ngo = await User.findOne({ _id: req.params.id, role: 'ngo' }).select('-password').lean();
    if (!ngo) return res.status(404).json({ success: false, message: 'NGO not found' });
    res.json({ success: true, data: ngo });
  } catch (error) {
    next(error);
  }
};

export const getCompletedDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find({ ngo: req.params.id, status: 'completed' })
      .populate('donor', 'name avatar')
      .sort('-createdAt')
      .lean();
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    next(error);
  }
};
