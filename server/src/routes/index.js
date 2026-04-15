import { Router } from "express";
import productRoute from "./product.js";
const route = Router();

route.use("/products", productRoute);

export default route;