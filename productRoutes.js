import express from "express";
import { createProduct,getProducts,getAdminProducts,updateProduct,deleteProduct} from "../contollers/productController.js";
import {protect} from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/create",protect,createProduct);
router.get("/",getProducts);
router.get("/:id",getProducts);
router.get("/admin",protect,getAdminProducts);
router.put("/:id",protect,updateProduct);
router.delete("/:id",protect,deleteProduct);
export default router;