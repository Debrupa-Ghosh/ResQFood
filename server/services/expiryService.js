import Donation from '../models/Donation.js';

export const calcExpiryPriority = (expiryTime) => {
  const diffHours = (expiryTime - new Date()) / (1000 * 60 * 60);
  if (diffHours < 2) return 'high';
  if (diffHours < 6) return 'medium';
  return 'low';
};

export const updateExpiredDonations = async () => {
  try {
    const result = await Donation.updateMany(
      { expiryTime: { $lt: new Date() }, status: { $in: ['posted', 'matched'] } },
      { status: 'expired' }
    );
    console.log(`Expired ${result.modifiedCount} donations.`);
  } catch (error) {
    console.error('Error updating expired donations:', error);
  }
};
