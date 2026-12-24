
import { Router } from "express";

// Controladores.
import {
    createSolicitud,
    getMisSolicitudes,
    getSolicitudesAdmin,
    updateEstadoSolicitud
} from "../controllers/solicitudAdopcion.controller.js";

// Middleware de validación.
import { validarCampos } from "../middlewares/validarCampos.js";

// Validaciones de solicitudes.
import {
    validarIdMascotaSolicitud,
    validarIdSolicitud,
    validarCrearSolicitud,
    validarActualizarEstadoSolicitud
} from "../middlewares/solicitudAdopcion.validators.js";

const router = Router();

// Crear una solicitud de adopción para una mascota.
router.post(
    "/mascotas/:mascotaId",
    validarIdMascotaSolicitud,
    validarCrearSolicitud,
    validarCampos,
    createSolicitud
);

// Obtener las solicitudes del usuario autenticado.
router.get(
    "/mis-solicitudes",
    getMisSolicitudes
);

// Obtener todas las solicitudes para administración.
router.get(
    "/admin",
    getSolicitudesAdmin
);

// Aceptar o rechazar una solicitud.
router.patch(
    "/:id/estado",
    validarIdSolicitud,
    validarActualizarEstadoSolicitud,
    validarCampos,
    updateEstadoSolicitud
);

export default router;

