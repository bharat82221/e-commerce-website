import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import axios from "axios";
import { toast } from "react-hot-toast";

export const useAuthHook = create((set,get) => ({
    user:null,
    loading:false,

    signup: async(signupData)=>{
        set({loading:true});

        try {
            const res = await axiosInstance.post("/auth/signup",signupData);
            toast.success(res?.data?.msg);
            set({user:res?.data?.user,loading:false});
        } catch (error) {
            set({loading:false});
            toast.error(error?.response?.data?.msg);
        }
    },

    userAuth: async()=>{
        try {
            const res = await axiosInstance.get("/auth/me");
            set({user:res?.data?.user});
        } catch (error) {
            set({user:null});
            console.log(error-"this is the error here");
        }
    },

    login: async(loginData)=>{
        set({loading:true})

        try {
            const res = await axiosInstance.post("/auth/login",loginData);
            toast.success(res?.data?.msg);
            set({user:res?.data?.user,loading:false});
        } catch (error) {
            set({loading:false});
            toast.error(error?.response?.data?.msg);
        }
    },

    logout: async()=>{
        set({loading:true});

        try {
            const res = await axiosInstance.post("/auth/logout");
            toast.success(res?.data?.msg);
            set({user:null,loading:false});
        } catch (error) {
            set({loading:false});   
            toast.error(error?.response?.data?.msg);
        }
    }
}));