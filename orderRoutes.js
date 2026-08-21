import express from "express";
import { createOrder,updateOrder,deleteOrder, getMyOrders, getAdminOrders, updateOrderStatus } from "../contollers/orderController.js";


const router=express.Router();


router.post("/create",createOrder);
router.get("/my-order",getMyOrders);
router.get("/admin",getAdminOrders);
router.put("/orderstatus",updateOrderStatus);
router.put("/update",updateOrder);
router.delete("/delete",deleteOrder);

export default router;
