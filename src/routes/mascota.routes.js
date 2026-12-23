
import { Router } from "express";

// Controladores.
import {
    getMascotas,
    getMascotasAdmin,
    getMascotaById,
    createMascota,
    updateMascota,
    deleteMascota
} from "../controllers/mascota.controller.js";

// Middleware de validación.
import { validarCampos } from "../middlewares/validarCampos.js";

// Validaciones de mascotas.
import {
    validarIdMascota,
    validarCrearMascota,
    validarActualizarMascota,
    validarFiltrosMascotas
} from "../middlewares/mascota.validators.js";

const router = Router();

// Obtener todas las mascotas.
router.get(
    "/",
    validarFiltrosMascotas,
    validarCampos,
    getMascotas
);

// Obtener todas las mascotas para administración.
router.get(
    "/admin",
    validarFiltrosMascotas,
    validarCampos,
    getMascotasAdmin
);

// Obtener una mascota por su ID.
router.get(
    "/:id",
    validarIdMascota,
    validarCampos,
    getMascotaById
);

// Crear una mascota.
router.post(
    "/",
    validarCrearMascota,
    validarCampos,
    createMascota
);

// Actualizar una mascota.
router.put(
    "/:id",
    validarIdMascota,
    validarActualizarMascota,
    validarCampos,
    updateMascota
);

// Eliminar una mascota.
router.delete(
    "/:id",
    validarIdMascota,
    validarCampos,
    deleteMascota
);

export default router;

