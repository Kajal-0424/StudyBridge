import express from 'express';
import { getRequests, createRequest } from '../controllers/requestController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.route('/').get(getRequests).post(createRequest);

export default router;
