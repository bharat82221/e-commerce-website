import { CouponModel } from "../models/coupon.model.js";

export const getAllCoupons = async(req,res)=>{
    try {
        const user = req.user;
        const coupons = await CouponModel.find({
            $and:[
                {usedBy:{$nin:[user._id]}},
                {expirationDate:{$gte:new Date()}}
            ]
        })

        if(coupons.length===0) return res.status(400).json({msg:"No coupons available"});
        res.status(200).json({success:true,coupons});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const CheckCoupon = async(req,res)=>{
    try {
        const {code} = req.body;
        const user = req.user;

        const coupon = await CouponModel.findOne({couponCode:code,usedBy:{$nin:[user._id]}});
        if(!coupon) return res.status(400).json({msg:"Invalid coupon code"});
        if(coupon.expirationDate<new Date())return res.status(400).json({msg:"Coupon Expired"});
        res.status(200).json({success:true,coupon});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const createCoupon = async(req,res)=>{
    try {
        const {couponCode,discount,expirydate} = req.body;
        const user = req.user;

        const exisiting_coupon = await CouponModel.findOne({couponCode:couponCode});
        if(exisiting_coupon)return res.status(400).json({msg:"coupon already exists"});

        const new_coupon = await CouponModel.create({
            couponCode,
            DiscountPercentage:discount,
            expirationDate:expirydate,
        })

        res.status(200).json({success:true,coupon:new_coupon});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}