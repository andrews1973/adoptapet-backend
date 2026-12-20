
import { Router } from "express";

import {
    getMascotas,
    getMascotaById,
    createMascota,
    updateMascota,
    deleteMascota
} from "../controllers/mascota.controller.js";

const router = Router();

// Obtener todas las mascotas.
router.get("/", getMascotas);

// Obtener una mascota por ID.
router.get("/:id", getMascotaById);

// Crear una mascota.
router.post("/", createMascota);

// Actualizar una mascota.
router.put("/:id", updateMascota);

// Eliminar una mascota.
router.delete("/:id", deleteMascota);

export default router;
