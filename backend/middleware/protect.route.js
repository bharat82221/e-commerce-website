import jwt from "jsonwebtoken"
import { UserModel } from "../models/user.model.js";

export const protectRoute = async (req,res,next)=>{
    try {
        const accessToken = req.cookies.accessToken;

        if(!accessToken){
            return res.status(401).json({success:false,msg:"Unauthorized - no access token"});
        }

        const decoded = jwt.verify(accessToken,process.env.access_token_key);
        if(!decoded){
            return res.status(401).json({success:false,msg:"Unauthorized - invalid access token"});
        }

        const user = await UserModel.findById(decoded.userID).select("-password");
        req.user = user;
        next();
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:error.message});   
    }
}

export const adminRoute = async(req,res,next)=>{
    try {
        const user = req.user;
        if(user.role==="admin")next();
        else res.status(404).json({msg:"Unauthorized :- only admin can access this route"});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error.message})
    }
}