import { getDonorStats, getNgoStats, getAdminStats } from '../services/analyticsService.js';

export const getDonorAnalytics = async (req, res, next) => {
  try {
    const data = await getDonorStats(req.user.id, req.query);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getNgoAnalytics = async (req, res, next) => {
  try {
    const data = await getNgoStats(req.user.id, req.query);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getAdminAnalytics = async (req, res, next) => {
  try {
    const data = await getAdminStats(req.query);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const exportData = async (req, res, next) => {
  try {
    res.json({ success: true, message: 'Export logic not implemented' });
  } catch (error) {
    next(error);
  }
};
