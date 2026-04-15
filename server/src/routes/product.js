import { Router } from "express";
import { addProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/product.js";
const productRoute = Router();

productRoute.post("/", addProduct);

productRoute.put("/:id", updateProduct);

productRoute.get("/", getProducts);

productRoute.get("/:id", getProductById);

productRoute.delete("/:id", deleteProduct);

export default productRoute;