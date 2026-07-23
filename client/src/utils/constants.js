export const API_URL = '/api';

export const ROLES = {
  DONOR: 'donor',
  NGO: 'ngo',
  ADMIN: 'admin',
};

export const DONATION_STATUS = {
  PENDING: { value: 'pending', label: 'Pending', color: 'warning' },
  AVAILABLE: { value: 'available', label: 'Available', color: 'info' },
  ACCEPTED: { value: 'accepted', label: 'Accepted', color: 'primary' },
  PICKED_UP: { value: 'picked_up', label: 'Picked Up', color: 'accent' },
  COMPLETED: { value: 'completed', label: 'Completed', color: 'success' },
  CANCELLED: { value: 'cancelled', label: 'Cancelled', color: 'danger' },
  EXPIRED: { value: 'expired', label: 'Expired', color: 'danger' },
};

export const FOOD_CATEGORIES = [
  'Cooked Food',
  'Raw Ingredients',
  'Packaged Food',
  'Fruits & Vegetables',
  'Bakery Items',
  'Dairy Products',
  'Beverages',
  'Other'
];

export const BUSINESS_TYPES = [
  'Restaurant',
  'Hotel',
  'Supermarket',
  'Caterer',
  'Bakery',
  'Corporate Cafeteria',
  'Individual',
  'Other'
];

export const EXPIRY_PRIORITY = {
  HIGH: { maxHours: 2, color: 'bg-danger text-white' },
  MEDIUM: { maxHours: 6, color: 'bg-warning text-white' },
  LOW: { maxHours: 24, color: 'bg-success text-white' }
};

export const RELIABILITY_BADGES = {
  GOLD: { threshold: 90, color: 'text-yellow-500 bg-yellow-50' },
  SILVER: { threshold: 75, color: 'text-gray-500 bg-gray-50' },
  BRONZE: { threshold: 50, color: 'text-orange-500 bg-orange-50' }
};
