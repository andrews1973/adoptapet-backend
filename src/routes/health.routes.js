import { Router } from "express";

import { comprobarEstado } from "../controllers/health.controller.js";

// Creamos el router.
const router = Router();

// Comprobación del estado de la API.
router.get("/", comprobarEstado);

export default router;