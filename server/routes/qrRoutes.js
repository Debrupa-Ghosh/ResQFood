import express from 'express';
import { generateQR, verifyPickup, verifyDelivery } from '../controllers/qrController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/generate/:donationId', generateQR);
router.post('/verify/pickup', verifyPickup);
router.post('/verify/delivery', verifyDelivery);

export default router;
