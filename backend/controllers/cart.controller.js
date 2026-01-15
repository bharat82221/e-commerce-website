import { ProductModel } from "../models/product.model.js";

export const getCartItems = async(req,res)=>{
    try {
        const user = req.user;
        if(user.cart.length===0)return res.status(400).json({msg:"Cart is Empty"});

         const cartItems = await Promise.all(
            user.cart.map(async (item) => {
                const product = await ProductModel.findById(item.product);
                const quantity = item.quantity;
                return { product, quantity };
            })
        );
        res.status(200).json({success:true,cart:cartItems});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const addToCart = async(req,res)=>{
    try {
        const {product_id} = req.body;
        const user = req.user;

        const exisitingItem = user.cart.find((item)=>item.product.toString()===product_id);
        if(exisitingItem){
            exisitingItem.quantity+=1;
        }
        else{
            user.cart.push({product:product_id});
        }

        await user.save();
        res.status(200).json({success:true,msg:"Product added to cart successfully",cart:user.cart});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const removeAllcart = async(req,res)=>{
    try {
        const user = req.user;
        const {product_id} = req.body;
        if (!product_id) {
			user.cart = [];
		} else {
			user.cart = user.cart.filter((item) => item.product.toString() !== product_id);
		}
		await user.save();
        res.status(200).json({success:true,msg:"product removed successfully",cart:user.cart});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

export const updateQuantityCart = async(req,res)=>{
    try {
        const {product_id} = req.body;
        const {quantity} = req.body;
        const user = req.user;
        const existingItem = user.cart.find((item)=>item.product.toString()===product_id);
        if(!existingItem){
            return res.status(404).json({msg:"product not found in cart"});
        }

        if(quantity==0){
            user.cart = user.cart.filter((item)=>item.product.toString()!==product_id);
        }
        else{
            existingItem.quantity = quantity;
        }

        await user.save();
        res.status(200).json({success:true,msg:"Cart updates successfully",cart:user.cart});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message});
    }
}

