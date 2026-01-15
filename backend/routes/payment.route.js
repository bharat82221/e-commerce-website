import express from 'express';
import { protectRoute } from '../middleware/protect.route.js';
import {createCheckoutSession,checkOutSuccess} from '../controllers/payment.controller.js';

const router = express.Router();
router.use(protectRoute);

router.post('/create-checkout-session',createCheckoutSession);
router.post('/checkout-success',checkOutSuccess);


export default router;