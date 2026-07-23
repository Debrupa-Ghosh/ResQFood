import { body } from 'express-validator';

export const registerValidator = [
  body('name', 'Name is required').notEmpty(),
  body('email', 'Please include a valid email').isEmail(),
  body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  body('role', 'Invalid role').optional().isIn(['donor', 'ngo', 'admin'])
];

export const loginValidator = [
  body('email', 'Please include a valid email').isEmail(),
  body('password', 'Password is required').exists()
];
