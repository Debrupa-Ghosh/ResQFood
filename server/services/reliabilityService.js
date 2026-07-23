import User from '../models/User.js';
import Donation from '../models/Donation.js';

export const calculateReliability = async (userId) => {
  try {
    const donations = await Donation.find({ donor: userId });
    const total = donations.length;
    if (total === 0) return;

    const completed = donations.filter(d => d.status === 'completed').length;
    const cancelled = donations.filter(d => d.status === 'cancelled').length;
    
    // Simplified reliability calculation for demonstration
    let score = (completed * 10 - cancelled * 15) / (total * 10) * 100;
    score = Math.max(0, Math.min(100, score));

    let badge = 'none';
    if (score >= 90) badge = 'gold';
    else if (score >= 75) badge = 'silver';
    else if (score >= 60) badge = 'bronze';

    await User.findByIdAndUpdate(userId, { reliabilityScore: score, reliabilityBadge: badge });
  } catch (error) {
    console.error('Error calculating reliability:', error);
  }
};
