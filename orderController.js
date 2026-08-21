import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req,res)=>{
    try {
        const {product,quantity}=req.body;
        if (!product || !quantity || !quantity<=0){
            return res.status(400).json({
                message:"All fields are required"
            });
        }
    
        const productData=await Product.findById(product);
        if (!productData){
            return res.status(404).json({
                message:"Product Not found"
            });
        }
        if(productData.quantity < quantity){
            return res.status(400).json({
                message:"Insufficient stock"
            });
        }
        const amount=productData.price*quantity;
        productData.quantity=productData.quantity-quantity;
        await productData.save();

        const order=await Order.create({customer:req.userId,product:productData._id,quantity,amount,status:"Pending"});
    
        res.status(201).json({
            success:"Order Placed Successfully",
            order
        });
    } catch (error) {
        res.status(500).json({
            message:error.message
        });
    }
};
export const getMyOrders=async(req,res)=>{
    try{
        const orders=await Order.find({customer:req.userId})
        res.status(200).json({
            success:"Fetched",
            orders
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

export const getAdminOrders=async(res)=>{
    try{
        const orders=await Order.find();
        res.status(200).json({
            success:"Fetched",
            orders
        });
    }catch(error){
        res.status(500).json({message:"Failed",
            error:error.message
        });
    }
};

export const updateOrderStatus=async(res)=>{
    try{
        const order=await Order.find();
        res.status(200).json({
            success:"Updated",
            order
        })

    }catch(error){
        res.status(404).json({message:error.message})
    }
}
export const updateOrder=async(req,res)=>{
    try{
        const order=await Order.findByIdAndUpdate(req.params.id,req.body,{returnDocument:"after"});
        res.status(200).json({
            success:"Updated",
            order
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
export const deleteOrder=async(req,res)=>{
    try{
        const order=await Order.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success:"Deleted Successfully"
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
};
