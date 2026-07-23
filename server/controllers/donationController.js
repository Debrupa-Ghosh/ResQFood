import Donation from '../models/Donation.js';
import StatusHistory from '../models/StatusHistory.js';
import Notification from '../models/Notification.js';
import { calcExpiryPriority } from '../services/expiryService.js';
import { getSocketInstance } from '../socket/socketHandler.js';

export const createDonation = async (req, res, next) => {
  try {
    const expiryPriority = calcExpiryPriority(new Date(req.body.expiryTime));
    const donation = await Donation.create({
      ...req.body,
      donor: req.user.id,
      expiryPriority
    });

    res.status(201).json({ success: true, data: donation });
  } catch (error) {
    next(error);
  }
};

export const getDonations = async (req, res, next) => {
  try {
    const { status, category, vegNonVeg, page = 1, limit = 10, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;
    if (vegNonVeg) query.vegNonVeg = vegNonVeg;
    if (search) query.foodName = { $regex: search, $options: 'i' };

    const donations = await Donation.find(query)
      .populate('donor', 'name avatar')
      .sort({ expiryPriority: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .lean();

    const total = await Donation.countDocuments(query);
    res.json({ success: true, count: donations.length, total, data: donations });
  } catch (error) {
    next(error);
  }
};

export const getDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate('donor', 'name avatar profile')
      .populate('ngo', 'name avatar profile')
      .lean();
    if (!donation) return res.status(404).json({ success: false, message: 'Donation not found' });
    res.json({ success: true, data: donation });
  } catch (error) {
    next(error);
  }
};

export const getMyDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find({ donor: req.user.id }).sort('-createdAt').lean();
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    next(error);
  }
};

export const getAvailableDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find({
      status: 'posted',
      isReserved: false,
      expiryTime: { $gt: new Date() }
    }).sort({ expiryPriority: 1, createdAt: -1 }).populate('donor', 'name avatar').lean();
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    next(error);
  }
};

export const getAcceptedDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find({
      ngo: req.user.id,
      status: { $in: ['accepted', 'preparing', 'picked-up', 'delivered'] }
    }).sort('-createdAt').populate('donor', 'name avatar').lean();
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    next(error);
  }
};

export const acceptDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findOneAndUpdate(
      { _id: req.params.id, isReserved: false, status: 'posted' },
      { isReserved: true, ngo: req.user.id, status: 'accepted', reservedAt: new Date() },
      { new: true }
    );

    if (!donation) return res.status(400).json({ success: false, message: 'Donation already reserved or not found' });

    await StatusHistory.create({ donation: donation._id, status: 'accepted', changedBy: req.user.id });
    
    await Notification.create({
      user: donation.donor,
      type: 'donation_accepted',
      title: 'Donation Accepted',
      message: `Your donation ${donation.foodName} has been accepted by an NGO.`,
      data: { donationId: donation._id }
    });
    
    const io = getSocketInstance();
    if(io) io.to(donation.donor.toString()).emit('donation:statusUpdate', donation);

    res.json({ success: true, data: donation });
  } catch (error) {
    next(error);
  }
};

export const updateDonationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const donation = await Donation.findByIdAndUpdate(req.params.id, { status }, { new: true });
    
    await StatusHistory.create({ donation: donation._id, status, changedBy: req.user.id });

    const targetUser = req.user.role === 'donor' ? donation.ngo : donation.donor;
    if (targetUser) {
      await Notification.create({
        user: targetUser,
        type: 'status_update',
        title: 'Donation Status Updated',
        message: `Status of ${donation.foodName} changed to ${status}`,
        data: { donationId: donation._id }
      });
      const io = getSocketInstance();
      if(io) io.to(targetUser.toString()).emit('donation:statusUpdate', donation);
    }
    
    res.json({ success: true, data: donation });
  } catch (error) {
    next(error);
  }
};

export const cancelDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findOneAndUpdate(
      { _id: req.params.id, donor: req.user.id },
      { status: 'cancelled' },
      { new: true }
    );
    if (!donation) return res.status(404).json({ success: false, message: 'Donation not found' });
    
    await StatusHistory.create({ donation: donation._id, status: 'cancelled', changedBy: req.user.id });
    res.json({ success: true, data: donation });
  } catch (error) {
    next(error);
  }
};
