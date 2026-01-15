import { UserModel } from "../models/user.model.js";
import { redis } from "../lib/redis.js";
import jwt from "jsonwebtoken"

const tokens = (userID)=>{
    const accesstoken = jwt.sign({userID},process.env.access_token_key,{
        expiresIn:"15m"
    })

    const refreshtoken = jwt.sign({userID},process.env.refresh_token_key,{
        expiresIn:"7d"
    })
    
    return {accesstoken,refreshtoken};
}

export const signup = async (req,res)=>{
    const {name,email,password} = req.body;
    try {
        if(!name || !email || !password){
            return res.status(400).json({Success:false,msg:"All fields are Required"});
        }

        const existingUser = await UserModel.findOne({email});
        if(existingUser){
            return res.status(400).json({Success:false,msg:"User with same email id already exists"});
        }

        if(password.length<8){
            return res.status(401).json({success:false,msg:"password must be atleast 8 characters"})
        }

        const mail_format = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!email.match(mail_format)){
            return res.status(400).json({Success:false,msg:"Invalid email format"});
        }

        const user = await UserModel.create({
            name,email,password
        });

        const {accesstoken,refreshtoken} = tokens(user._id);
        await redis.set(`refresh-token ${user._id}`,refreshtoken,"EX",7*24*60*60);

        res.cookie("accessToken",accesstoken,{
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production",
            maxAge:15*60*1000
        })

        res.cookie("refreshToken",refreshtoken,{
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production",
            maxAge:7*24*60*60*1000
        })

        res.status(201).json({success:true,msg:"User SignUp Successfully",user:user});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"error while signup"})
    }
}

export const login = async (req,res)=>{
    const {email,password} = req.body;
    try {
        if(!email || !password){
            return res.status(400).json({success:false,msg:"All Fields are Required"})
        }

        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(404).json({success:false,msg:"Invalid Email"})
        }

        if(!(await user.checkPassword(password))){
            return res.status(401).json({success:false,msg:"Invalid Password"})
        }

        const {accesstoken,refreshtoken} = tokens(user._id);
        await redis.set(`refresh-token ${user._id}`,refreshtoken,"EX",7*24*60*60);

        res.cookie("accessToken",accesstoken,{
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production",
            maxAge:15*60*1000
        })

        res.cookie("refreshToken",refreshtoken,{
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production",
            maxAge:7*24*60*60*1000
        })

        res.status(200).json({success:true,msg:"User login Successfully",user:user})
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"error while login"})
    }
}

export const logout = async (req,res)=>{
    try {
        const refreshToken = req.cookies.refreshToken;
        const accessToken = req.cookies.accessToken;
        if(!accessToken && !refreshToken){
            return res.status(400).json({success:false,msg:"User already logged out"});
        }
        
        if(refreshToken){
            const decoded = jwt.verify(refreshToken,process.env.refresh_token_key);
            await redis.del(`refresh-token ${decoded.userID}`);
        }

        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        res.status(200).json({success:true,msg:"User logged out successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"error while logout"});
    }
}

export const refreshToken = async (req,res)=>{
    try {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(401).json({success:false,msg:"no refresh token present"});
        }

        const decoded = jwt.verify(refreshToken,process.env.refresh_token_key);
        const savedrefreshToken = await redis.get(`refresh-token ${decoded.userID}`);

        if(!savedrefreshToken || savedrefreshToken!==refreshToken){
            return res.status(401).json({success:false,msg:"invalid refresh token"});
        }

        const accesstoken = jwt.sign({userID:decoded.userID},process.env.access_token_key,{
            expiresIn:"15m"
        })

        res.cookie("accessToken",accesstoken,{
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production",
            maxAge:15*60*1000
        })

        res.status(200).json({success:true,msg:"Access token generated successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"error while creating new access token"});
    }
}

export const fetchUser = (req,res)=>{
    try {
        res.status(200).json({sucess:true,user:req.user});
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false,msg:"error while fetching user"});
    }
}