import express from 'express';
import { getStats, getUsers, verifyNgo, blockUser, deleteUser, getAllDonations, getAdminLogs } from '../controllers/adminController.js';
import { verifyNgoValidator } from '../validators/ngoValidators.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getUsers);
router.patch('/ngos/:id/verify', verifyNgoValidator, validate, verifyNgo);
router.patch('/users/:id/block', blockUser);
router.delete('/users/:id', deleteUser);
router.get('/donations', getAllDonations);
router.get('/logs', getAdminLogs);

export default router;
