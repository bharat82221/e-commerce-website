import mongoose from "mongoose";

const coupone_schema = new mongoose.Schema({
    couponCode:{
        type:String,
        required:true,
        unique:true
    },
    DiscountPercentage:{
        type:Number,
        required:true,
        default:0,
        min:0,
        max:100
    },
    expirationDate:{
        type:Date,
        required:true
    },
    usedBy:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User'
        }
    ]
},{timestamps:true});

export const CouponModel = mongoose.model('Coupon',coupone_schema);