import mongoose from "mongoose";

const product_schema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true,
            default:""
        },
        price:{
            type:Number,
            required:true,
            default:20
        },
        image:{
            type:String,
            required:true,
            default:"",
            unique:true
        },
        isFeatured:{
            type:Boolean,
            default:false
        },
        category:{
            type:String,
            required:true
        },
        audience:{
            type:String,
            enum:["Men","Women","Kids","none"],
            required:true
        }
    },
    {
        timestamps:true
    }
)

export const ProductModel = new mongoose.model("Product",product_schema);