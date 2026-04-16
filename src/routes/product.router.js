import { Router } from "express";
import productController from "../controller/product.controller.js";


const router = Router();

router.get("/products", productController.getProducts);
export default router;