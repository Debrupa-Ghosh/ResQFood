import express from 'express';
import { createSchedule, getMySchedules, updateSchedule, toggleSchedule, deleteSchedule } from '../controllers/scheduleController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';

const router = express.Router();

router.use(protect, authorize('donor'));

router.post('/', createSchedule);
router.get('/mine', getMySchedules);
router.put('/:id', updateSchedule);
router.patch('/:id/toggle', toggleSchedule);
router.delete('/:id', deleteSchedule);

export default router;
