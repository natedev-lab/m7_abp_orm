import express from "express";
import * as salesController from "../controllers/sales.controller.js";
import validateBody from "../middlewares/validateBody.js";

const router = express.Router();

//GET ALL sales
router.get("/", salesController.getAllSales);

//GET sale BY ID
router.get("/:id", salesController.getSaleById);

//ADD NEW sales
router.post("/", validateBody, salesController.createSale);

export default router;