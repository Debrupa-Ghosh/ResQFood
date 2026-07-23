import { body } from 'express-validator';

export const createDonationValidator = [
  body('foodName', 'Food name is required').notEmpty(),
  body('category', 'Invalid category').isIn(['cooked', 'raw', 'bakery', 'dairy', 'fruits', 'vegetables', 'packaged', 'beverages', 'other']),
  body('quantity', 'Quantity must be greater than 0').isFloat({ gt: 0 }),
  body('meals', 'Meals must be greater than 0').isInt({ gt: 0 }),
  body('expiryTime', 'Expiry time is required').notEmpty(),
  body('pickupAddress', 'Pickup address is required').notEmpty()
];
