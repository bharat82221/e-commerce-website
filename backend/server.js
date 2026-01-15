import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import AuthRoutes from "./routes/auth.route.js"
import ProductRoutes from "./routes/product.route.js";
import cartRoutes from "./routes/cart.route.js";
import couponRoutes from "./routes/coupon.route.js";
import paymentRoutes from "./routes/payment.route.js";
import cors from 'cors';


dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",AuthRoutes);
app.use("/api/products",ProductRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/coupon",couponRoutes);
app.use("/api/payment",paymentRoutes);



app.listen(PORT,()=>{
    console.log("listening to port... ",PORT);
    connectDB();
})

