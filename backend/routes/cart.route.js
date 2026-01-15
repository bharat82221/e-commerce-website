import express from 'express'
import {getCartItems,addToCart,removeAllcart,updateQuantityCart} from '../controllers/cart.controller.js'
import {protectRoute} from "../middleware/protect.route.js"

const router = express.Router();
router.use(protectRoute);

router.get('/',getCartItems);
router.post('/add',addToCart);
router.post('/remove',removeAllcart);
router.put('/update',updateQuantityCart);

export default router;