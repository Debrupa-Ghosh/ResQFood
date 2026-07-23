import DonationSchedule from '../models/DonationSchedule.js';

export const createSchedule = async (req, res, next) => {
  try {
    const schedule = await DonationSchedule.create({
      ...req.body,
      donor: req.user.id
    });
    res.status(201).json({ success: true, data: schedule });
  } catch (error) {
    next(error);
  }
};

export const getMySchedules = async (req, res, next) => {
  try {
    const schedules = await DonationSchedule.find({ donor: req.user.id }).sort('-createdAt').lean();
    res.json({ success: true, data: schedules });
  } catch (error) {
    next(error);
  }
};

export const updateSchedule = async (req, res, next) => {
  try {
    const schedule = await DonationSchedule.findOneAndUpdate(
      { _id: req.params.id, donor: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!schedule) return res.status(404).json({ success: false, message: 'Schedule not found' });
    res.json({ success: true, data: schedule });
  } catch (error) {
    next(error);
  }
};

export const toggleSchedule = async (req, res, next) => {
  try {
    const schedule = await DonationSchedule.findOne({ _id: req.params.id, donor: req.user.id });
    if (!schedule) return res.status(404).json({ success: false, message: 'Schedule not found' });
    schedule.isActive = !schedule.isActive;
    await schedule.save();
    res.json({ success: true, data: schedule });
  } catch (error) {
    next(error);
  }
};

export const deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await DonationSchedule.findOneAndDelete({ _id: req.params.id, donor: req.user.id });
    if (!schedule) return res.status(404).json({ success: false, message: 'Schedule not found' });
    res.json({ success: true, message: 'Schedule deleted' });
  } catch (error) {
    next(error);
  }
};
