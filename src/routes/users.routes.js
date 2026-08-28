import express from "express";
import * as usersController from "../controllers/users.controller.js";
import validateBody from "../middlewares/validateBody.js";


const router = express.Router();


//GET ALL USERS
router.get("/", usersController.getAllUsers);

//GET USER BY ID
router.get("/:id", usersController.getUserById);

//ADD NEW USERS
router.post("/", validateBody, usersController.createUser);

//UPDATE USER BY ID
router.put("/:id", validateBody, usersController.updateUser);

//UPDATE USER BY ID
router.delete("/:id", usersController.deleteUser);

export default router;