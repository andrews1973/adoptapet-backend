
import { Router } from "express";

// Controladores.
import {
    getEspecies,
} from "../controllers/especie.controller.js";

const router = Router();

// Obtener todas las especies.
router.get("/", getEspecies);

export default router;
