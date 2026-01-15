import express from "express"
import {signup,login,logout,refreshToken,fetchUser} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/protect.route.js";

const router = express.Router();

router.post('/signup',signup);
router.post('/login',login);
router.post('/logout',logout); 
router.post('/refresh-token',refreshToken); 
router.get('/me',protectRoute,fetchUser); 

export default router;