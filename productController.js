
import Product from "../models/Product.js";

export const createProduct=async(req,res)=>{
    try {
        console.log("success");
        const {name,description,price,quantity}=req.body;
        if(!name || !description || !price || !quantity){
            return res.status(404).json({
                message:"All fields are required"
            });
        }
        if (price<0 || quantity<0){
            return res.status(500).json({
                message:"Price and Quantity cannot be empty"
            });
        }
        const product = await Product.create({name,description,price,quantity,adminId:req.userId})
        res.status(201).json({
            success:"Created",
            product
        });
    } catch (error) {
        res.status(500).json({
            message:error.message
        });
    }
};
export const getProducts=async(req,res)=>{
    try{
            const products=await Product.find();
        res.status(200).json({
            success:"Fetched",
            products
        });
        }    
    
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

export const getAdminProducts=async(req,res)=>{
    try{
        const products=await Product.find({adminId:req.userId});
        res.json(products);

    }catch(error){
        res.status(500).json({
            message:"Failed to fetch ",
            error:error.message
        });
    }
};
export const updateProduct=async (req,res)=>{
    try{
        const product=await Product.findOneAndUpdate({_id:req.params.id,adminId:req.userId},req.body,{new:true,runValidators:true});
        if(!product){
            return res.status(404).json({
                message:"Product not found"
            });}

        res.json({
            success:"Updated",
            product
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
export const deleteProduct=async(req,res)=>{
    try{
        const product=await Product.findOneAndDelete({_id:req.params.id,adminId:req.userId});
        if(!product){
            return res.status(404).json({
                message:"Product not found"
            })
        }
        res.status(200).json({success:"Product Deleted"})
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};