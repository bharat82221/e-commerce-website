import {create} from "zustand";
import toast from "react-hot-toast";
import {axiosInstance} from "../lib/axios";
import { useCartHook } from "./useCartHook";

export const useProductHook = create((set,get)=>({
    products:[],
    loading: false,

    createProduct: async(productData)=>{
        set({loading:true});

        try {
            const res = await axiosInstance.post("/products/create",productData);
            toast.success(res?.data?.msg);
            set((prevProducts) => ({
                products: [...prevProducts.products,res?.data?.product],
            }))
            set({loading:false});
        } catch (error) {
            toast.error(error?.response?.data?.msg);
            set({loading:false});
        }
    },

    fetchProducts: async()=>{
        set({loading:true});

        try {
            const res = await axiosInstance.get("/products");
            set({products:res?.data?.products,loading:false})
        } catch (error) {
            toast.error(error?.response?.data?.msg);
            set({loading:false});
        }
    },

    toggleFeaturedProduct: async(productId)=>{
        set({ loading: true });
		try {
			const response = await axiosInstance.patch(`/products/toggle/${productId}`);
            toast.success(response?.data?.msg);
			set((prevProducts) => ({
				products: prevProducts.products.map((product) =>
					product._id === productId ? { ...product, isFeatured: response.data.product.isFeatured } : product
				),
				loading: false,
			}));
		} catch (error) {
			set({ loading: false });
			toast.error(error?.response?.data?.msg || "Failed to update product");
		}
    },

    deleteProduct: async(productId)=>{
        set({loading:true});

        try {
            const res = await axiosInstance.delete(`/products/delete/${productId}`);
            toast.success(res?.data?.msg);
            set((prevProducts) => ({
                products: prevProducts.products.filter((product)=>product._id!==productId),
                loading:false,
            }))
            const {removeAllfromcart} = useCartHook();
            removeAllfromcart(productId);

        } catch (error) {
            set({loading:false});
            toast.error(error?.response?.data?.msg);
        }
    },

    fetchProductByCategory: async(category)=>{
        set({loading:true});

        try {
            const res = await axiosInstance.get(`/products/category/${category}`);
            set({products:res?.data?.categoryProducts,loading:false});
        } catch (error) {
            set({loading:false});
            toast.error(error?.response?.data?.msg);
        }
    }





}))