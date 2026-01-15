import mongoose from 'mongoose'

const order_schema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    products:[
        {
            quantity:{
                type:Number,
                default:1
            },
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
            },
            price:{
                type:Number,
                required:true
            }
        }
    ],
    totalAmount:{
        type:Number,
        required:true
    },
    stripePaymentId:{
        type:String,
        required:true,
        unique:true  
    }
},{timestamps:true})

export const OrderModel = mongoose.model('Order',order_schema);