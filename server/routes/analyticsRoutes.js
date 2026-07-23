import express from 'express';
import { getDonorAnalytics, getNgoAnalytics, getAdminAnalytics, exportData } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';

const router = express.Router();

router.get('/donor', protect, authorize('donor'), getDonorAnalytics);
router.get('/ngo', protect, authorize('ngo'), getNgoAnalytics);
router.get('/admin', protect, authorize('admin'), getAdminAnalytics);
router.get('/export', protect, exportData);

export default router;
