import express from 'express';
import { createDonation, getDonations, getDonation, getMyDonations, getAvailableDonations, getAcceptedDonations, acceptDonation, updateDonationStatus, cancelDonation } from '../controllers/donationController.js';
import { createDonationValidator } from '../validators/donationValidators.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';

const router = express.Router();

router.post('/', protect, authorize('donor'), createDonationValidator, validate, createDonation);
router.get('/', protect, getDonations);
router.get('/donor/mine', protect, authorize('donor'), getMyDonations);
router.get('/ngo/available', protect, authorize('ngo'), getAvailableDonations);
router.get('/ngo/accepted', protect, authorize('ngo'), getAcceptedDonations);
router.get('/:id', protect, getDonation);
router.patch('/:id/accept', protect, authorize('ngo'), acceptDonation);
router.patch('/:id/status', protect, updateDonationStatus);
router.delete('/:id', protect, authorize('donor'), cancelDonation);

export default router;
