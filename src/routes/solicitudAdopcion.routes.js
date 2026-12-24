import { Router } from "express";

import {
    createSolicitud,
    getMisSolicitudes,
    getSolicitudesAdmin,
    updateEstadoSolicitud
} from "../controllers/solicitudAdopcion.controller.js";

import {
    validarIdSolicitud,
    validarIdMascotaSolicitud,
    validarCrearSolicitud,
    validarActualizarEstadoSolicitud
} from "../middlewares/solicitudAdopcion.validators.js";

import { validarCampos } from "../middlewares/validarCampos.js";

import verificarToken from "../middlewares/verificarToken.js";
import cargarUsuario from "../middlewares/cargarUsuario.js";
import verificarAdmin from "../middlewares/verificarAdmin.js";

const router = Router();

// Crear una solicitud de adopción para una mascota.
router.post(
    "/mascotas/:mascotaId",
    verificarToken,
    cargarUsuario,
    validarIdMascotaSolicitud,
    validarCrearSolicitud,
    validarCampos,
    createSolicitud
);

// Obtener las solicitudes del usuario autenticado.
router.get(
    "/mis-solicitudes",
    verificarToken,
    cargarUsuario,
    getMisSolicitudes
);

// Obtener todas las solicitudes para administración.
router.get(
    "/admin",
    verificarToken,
    cargarUsuario,
    verificarAdmin,
    getSolicitudesAdmin
);

// Aceptar o rechazar una solicitud.
router.patch(
    "/:id/estado",
    verificarToken,
    cargarUsuario,
    verificarAdmin,
    validarIdSolicitud,
    validarActualizarEstadoSolicitud,
    validarCampos,
    updateEstadoSolicitud
);

export default router;