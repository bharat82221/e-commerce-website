import express from "express"
import { protectRoute,adminRoute } from "../middleware/protect.route.js";
import { getAllProducts,getFeaturedProducts,categoryProducts,getRecommends,CreateProduct,deleteProduct,toggleFeaturedProduct } from "../controllers/product.controller.js";

const router = express.Router();

router.get("/",protectRoute,adminRoute,getAllProducts);
router.get("/featured",protectRoute,getFeaturedProducts);
router.get("/category/:category",protectRoute,categoryProducts);
router.get("/recommends",protectRoute,getRecommends);
router.post("/create",protectRoute,adminRoute,CreateProduct);
router.delete('/delete/:id',protectRoute,adminRoute,deleteProduct);
router.patch('/toggle/:id',protectRoute,adminRoute,toggleFeaturedProduct);


export default router;
