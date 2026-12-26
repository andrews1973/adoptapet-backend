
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

// Middlewares de autenticación y autorización.
import verificarToken from "../middlewares/verificarToken.js";
import cargarUsuario from "../middlewares/cargarUsuario.js";
import verificarAdmin from "../middlewares/verificarAdmin.js";

// Middleware para subir imágenes.
import subirImagen from "../middlewares/subirImagen.js";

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
    verificarToken,
    cargarUsuario,
    verificarAdmin,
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
    verificarToken,
    cargarUsuario,
    verificarAdmin,
    subirImagen.single("imagen"),
    validarCrearMascota,
    validarCampos,
    createMascota
);

// Actualizar una mascota.
router.put(
    "/:id",
    verificarToken,
    cargarUsuario,
    verificarAdmin,
    validarIdMascota,
    subirImagen.single("imagen"),
    validarActualizarMascota,
    validarCampos,
    updateMascota
);

// Eliminar una mascota.
router.delete(
    "/:id",
    verificarToken,
    cargarUsuario,
    verificarAdmin,
    validarIdMascota,
    validarCampos,
    deleteMascota
);

export default router;
