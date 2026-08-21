import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const generateToken=(userId)=>{
    return jwt.sign(
        {userId},process.env.JWT_SECRET,{expiresIn:"1d"}
    );
};

export const register=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body;
        if (!name || !email || !password || !role ){
            return res.status(400).json({
                message:"All fields are required"
            });
        }
        const existingUser=await User.findOne({email});
        if (existingUser){
            return res.status(400).json({
                message:"Email already exist"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({
            name,email,password:hashedPassword,role:role==="admin" ? "admin" : "user"
        });
        res.status(201).json({
            success:"Account created",
            user
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

export const login = async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if (!user){
            return res.status(404).json({message:"User Not Found"});
        }
        const isMatch=await bcrypt.compare(
            password,user.password
        );
        if(!isMatch){
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }
        const token=generateToken(user._id);
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            sameSite:"lax",
            maxAge:24*60*60*1000,
        });
        res.json({message:"Login successful",role:user.role});
    }
    catch (error) {
        res.status(500).json({message:error.message});
    }
};

export const getMe=async(req,res)=>{
    try{
        const user=await User.findById(req.userId).select("-password");
        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }
        res.json({user});
    }catch(error){
        res.status(500).json({
            message:"Failed to get user",
            error:error.message
        })
    }
};

export const logout=async(req,res)=>{
    res.clearCookie("token",{
        httpOnly:true,
        secure:false,
        sameSite:"lax",
    });
    res.json({
        message:"Logout successful"
    });
};

