import Donation from '../models/Donation.js';

export const getDonorStats = async (userId, filters) => {
  // basic mock for aggregation
  return { totalDonations: 0, totalMeals: 0 };
};

export const getNgoStats = async (userId, filters) => {
  return { totalReceived: 0, totalMeals: 0 };
};

export const getAdminStats = async (filters) => {
  return { growth: 0 };
};
