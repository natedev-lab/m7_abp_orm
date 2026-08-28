import express from "express";
import * as categoriesController from "../controllers/categories.controller.js";
import validateBody from "../middlewares/validateBody.js";

const router = express.Router();

//GET ALL categories
router.get("/", categoriesController.getAllCategories);

//GET Category BY ID
router.get("/:id", categoriesController.getCategoryById);

//ADD NEW categories
router.post("/", validateBody, categoriesController.createCategory);

export default router;