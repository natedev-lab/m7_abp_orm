import express from "express";
import * as productsController from "../controllers/products.controller.js";
import validateBody from "../middlewares/validateBody.js";


const router = express.Router();


//GET ALL products
router.get("/", productsController.getAllProducts);

//GET Product BY ID
router.get("/:id", productsController.getProductById);

//ADD NEW products
router.post("/", validateBody, productsController.createProduct);

//UPDATE Product BY ID
router.put("/:id", validateBody, productsController.updateProduct);

//UPDATE Product BY ID
router.delete("/:id", productsController.deleteProduct);

export default router;