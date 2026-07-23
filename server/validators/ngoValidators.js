import { body } from 'express-validator';

export const verifyNgoValidator = [
  body('status', 'Invalid status').isIn(['verified', 'rejected']),
  body('reason', 'Reason is required for rejection').if(body('status').equals('rejected')).notEmpty()
];
