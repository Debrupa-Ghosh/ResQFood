import express from 'express';
import { getRecommendations } from '../controllers/matchingController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';

const router = express.Router();

router.post('/recommend', protect, authorize('donor'), getRecommendations);

export default router;
