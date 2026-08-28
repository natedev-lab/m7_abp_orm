import { Router } from "express";
import { updateProfile } from "../controllers/profile.controller.js"; // Ajusta la ruta según tus carpetas
import { getProfileById } from "../controllers/profile.controller.js";
import { checkUsernameExist } from "../controllers/profile.controller.js";
const router = Router();

// 1. Rutas específicas PRIMERO
router.get("/username/:username", checkUsernameExist);

// Esta ruta atrapará tu petición PUT a /api/profiles/:id
router.get("/:id", getProfileById);
router.put("/:id", updateProfile);

export default router;