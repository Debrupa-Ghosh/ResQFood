import express from 'express';
import { getAllNgos, getNgo, getCompletedDonations } from '../controllers/ngoController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getAllNgos);
router.get('/:id', protect, getNgo);
router.get('/:id/completed', protect, getCompletedDonations);

export default router;
