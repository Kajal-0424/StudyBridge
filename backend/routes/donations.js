import express from 'express';
import { getDonations, getDonation, createDonation, updateDonation, deleteDonation } from '../controllers/donationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getDonations)
  .post(protect, createDonation);

router.route('/:id')
  .get(getDonation)
  .put(protect, updateDonation)
  .delete(protect, deleteDonation);

export default router;
