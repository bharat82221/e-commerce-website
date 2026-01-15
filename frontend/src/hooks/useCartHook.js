import { create } from "zustand";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

export const useCartHook = create((set,get)=>({
    cart:[],
    coupon:null,
    total:0,
    subtotal:0,

    getCartItems: async()=>{
        try {
            const res = await axiosInstance.get("/cart");
            set({cart:res.data.cart});
        } catch (error) {
           
        }
    },

    addToCart: async (product) => {
    try {
        const res = await axiosInstance.post("/cart/add", {
        product_id: product._id,
        });

        toast.success(res?.data?.msg);

        set((state) => {
        const existingItem = state.cart.find(
            (item) => item.product._id === product._id
        );

        let newCart;

        if (existingItem) {
            newCart = state.cart.map((item) =>
            item.product._id === product._id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
        } else {
            newCart = [
            ...state.cart,
            {
                product: product,
                quantity: 1,
            },
            ];
        }

        return { cart: newCart };
        });
    } catch (error) {
        toast.error(error?.response?.data?.msg);
    }
    },


    removeAllfromcart: async(product_id)=>{
        try {
            const res = await axiosInstance.post("/cart/remove",{product_id:product_id});
            toast.success(res?.data?.msg);
            set((prevCart) => ({cart:prevCart.cart.filter((item)=>item.product._id!==product_id)}));
        } catch (error) {
            toast.error(error?.response?.data?.msg);
        }
    },

    updateQuantityCart: async (product_id, quantity) => {
    try {
        if (quantity === 0) {
        get().removeAllfromcart(product_id);
        return;
        }

        const res = await axiosInstance.put("/cart/update", {
        product_id,
        quantity,
        });

        toast.success(res?.data?.msg);

        set((state) => ({
        cart: state.cart.map((item) =>
            item.product._id === product_id
            ? { ...item, quantity: quantity }
            : item
        ),
        }));
    } catch (error) {
        toast.error(error?.response?.data?.msg);
    }
    },

    clearCart: async () => {
		set({ cart: [], coupon: null, total: 0, subtotal: 0 });
	},


}))