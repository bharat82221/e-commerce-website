import { ProductModel } from "../models/product.model.js"
import { redis } from "../lib/redis.js";
import cloudinary from "../lib/cloudinary.js";

export const getAllProducts = async(req,res)=>{
    try {
        const products = await ProductModel.find({});
        res.status(200).json({success:true,products});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const getFeaturedProducts = async(req,res)=>{
    try {
        let featuredProducts = redis.get("featured_products");
        if(featuredProducts){
            return res.status(200).json({success:true,products:JSON.parse(featuredProducts)});
        }

        featuredProducts = await ProductModel.find({isFeatured:true});
        if(!featuredProducts) return res.status(400).json({msg:"No featured products"});

        await redis.set("featured_products",JSON.stringify(featuredProducts));
        res.status(200).json({success:true,featuredProducts});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const categoryProducts = async(req,res)=>{
    try {
        const category = req.params.category;
        const categoryProducts = await ProductModel.find({category});

        if(!categoryProducts) return res.status(400).json({msg:"No products in this category"});

        res.status(200).json({success:true,categoryProducts});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const getRecommends = async(req,res)=>{
    try {
        const recommends = await ProductModel.aggregate([
            {
                $sample:{size:8}
            }
        ]);
        if(!recommends || recommends.length===0) return res.status(400).json({success:false,msg:"No recommends"});
        res.status(200).json({success:true,recommends});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const CreateProduct = async(req,res)=>{
    try {
        const {name,description,price,category,image,audience} = req.body;
        if(!name || !description || !price || !category || !image || !audience){
            return res.status(400).json({msg:"All fields are required",Missing:[
                !name && "name",
                !description && description,
                !price && "price",
                !category && "category",
                !image && "image",
                !audience && "audience"
            ].filter(Boolean)});
        }

        let cloudinary_image = null;
        if(image){
            cloudinary_image = await cloudinary.uploader.upload(image,{folder:"Products"});
        }

        const product = await ProductModel.create({
            name,description,price,category,audience,
            image:cloudinary_image?.url
        })

        res.status(201).json({success:true,product});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const deleteProduct = async(req,res)=>{
    try {
        const product_id = req.params.id;
        const user = req.user;
        const product = await ProductModel.findById(product_id);
        if(!product)return res.status(400).json({msg:"Product not found"});

        user.cart = user.cart.filter((item) => item.product.toString() !== product_id);

        if(product.image){
            const image_id = product.image.split("/").pop().split(".")[0];
            await cloudinary.uploader.destroy(`/Products/${image_id}`);
            console.log("image deleted from cloudinary");
        }
        else{
            console.log("No image found");
        }

        if(product.isFeatured){
            let featuredProducts = await redis.get("featured_products");
            if(featuredProducts){
                featuredProducts = JSON.parse(featuredProducts);
                const updatedFeaturedProducts  = featuredProducts.filter((p)=>p._id.toString()!==product_id);
                if(updatedFeaturedProducts.length!==featuredProducts.length){
                    await redis.set("featured_products",JSON.stringify(updatedFeaturedProducts));
                }
            }
        }

        await ProductModel.findByIdAndDelete(product_id);
        res.status(200).json({success:true,msg:"Product deleted successfully"});

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const toggleFeaturedProduct = async(req,res)=>{
    try {
        const product_id = req.params.id;
        const product = await ProductModel.findById(product_id);
        if(product){
            product.isFeatured = !product.isFeatured;
            await product.save();
            const updatedFeaturedProducts = await ProductModel.find({isFeatured:true}).lean();
            await redis.set("featured_products",JSON.stringify(updatedFeaturedProducts));
            res.status(200).json({success:true,msg:"product toggle successfully",product});
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

