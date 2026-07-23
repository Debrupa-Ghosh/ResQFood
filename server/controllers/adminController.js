import User from '../models/User.js';
import Donation from '../models/Donation.js';
import AdminLog from '../models/AdminLog.js';
import Notification from '../models/Notification.js';

export const getStats = async (req, res, next) => {
  try {
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const totalNgos = await User.countDocuments({ role: 'ngo' });
    const totalDonations = await Donation.countDocuments();
    const pendingVerifications = await User.countDocuments({ role: 'ngo', isVerified: false });
    const completedDeliveries = await Donation.countDocuments({ status: 'completed' });
    
    const quantityAgg = await Donation.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, totalQuantity: { $sum: '$quantity' }, totalMeals: { $sum: '$meals' } } }
    ]);
    
    res.json({ success: true, data: {
      totalDonors, totalNgos, totalDonations, pendingVerifications, completedDeliveries,
      totalMealsSaved: quantityAgg[0]?.totalMeals || 0,
      foodWastePrevented: quantityAgg[0]?.totalQuantity || 0
    } });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const { role, isBlocked, search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (role) query.role = role;
    if (isBlocked) query.isBlocked = isBlocked === 'true';
    if (search) query.name = { $regex: search, $options: 'i' };

    const users = await User.find(query).select('-password')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .lean();
    const total = await User.countDocuments(query);
    res.json({ success: true, count: users.length, total, data: users });
  } catch (error) {
    next(error);
  }
};

export const verifyNgo = async (req, res, next) => {
  try {
    const { status, reason } = req.body;
    const isVerified = status === 'verified';
    const ngo = await User.findByIdAndUpdate(req.params.id, { isVerified }, { new: true }).select('-password');
    if (!ngo) return res.status(404).json({ success: false, message: 'NGO not found' });
    
    await AdminLog.create({ admin: req.user.id, action: 'VERIFY_NGO', target: ngo._id, targetModel: 'User', details: `Status: ${status}, Reason: ${reason || 'N/A'}` });
    
    await Notification.create({
      user: ngo._id, type: 'ngo_verified', title: 'Verification Update',
      message: `Your account verification status has been updated to: ${status}.`
    });
    
    res.json({ success: true, data: ngo });
  } catch (error) {
    next(error);
  }
};

export const blockUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    user.isBlocked = !user.isBlocked;
    await user.save();
    
    await AdminLog.create({ admin: req.user.id, action: 'BLOCK_USER', target: user._id, targetModel: 'User', details: `isBlocked set to ${user.isBlocked}` });
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    
    await AdminLog.create({ admin: req.user.id, action: 'DELETE_USER', target: req.params.id, targetModel: 'User', details: `Deleted user ${user.email}` });
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};

export const getAllDonations = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const donations = await Donation.find().populate('donor ngo', 'name').skip((page - 1) * limit).limit(limit).lean();
    const total = await Donation.countDocuments();
    res.json({ success: true, count: donations.length, total, data: donations });
  } catch (error) {
    next(error);
  }
};

export const getAdminLogs = async (req, res, next) => {
  try {
    const logs = await AdminLog.find().populate('admin', 'name').sort('-createdAt').limit(50).lean();
    res.json({ success: true, data: logs });
  } catch (error) {
    next(error);
  }
};
