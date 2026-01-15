import express from 'express';
import { protectRoute,adminRoute } from '../middleware/protect.route.js';
import {getAllCoupons,CheckCoupon,createCoupon} from '../controllers/coupon.controller.js';

const router = express.Router();
router.use(protectRoute);

router.get('/',getAllCoupons);
router.post('/create-coupon',protectRoute,adminRoute,createCoupon);
router.post('/check-coupon',CheckCoupon);

export default router;