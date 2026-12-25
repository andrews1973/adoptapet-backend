
import { Router } from "express";

// Controladores.
import {
    registrarUsuario,
    obtenerPerfilUsuario
} from "../controllers/usuario.controller.js";

// Middleware de validación.
import { validarCampos } from "../middlewares/validarCampos.js";
import { validarRegistroUsuario } from "../middlewares/usuario.validators.js";

// Middlewares de autenticación.
import verificarToken from "../middlewares/verificarToken.js";
import cargarUsuario from "../middlewares/cargarUsuario.js";

const router = Router();

// Registrar el perfil de un usuario autenticado con Firebase.
router.post(
    "/registro",
    verificarToken,
    validarRegistroUsuario,
    validarCampos,
    registrarUsuario
);

// Obtener el perfil del usuario autenticado.
router.get(
    "/perfil",
    verificarToken,
    cargarUsuario,
    obtenerPerfilUsuario
);

export default router;

/*

{
    "ok": true,
    "msg": "Perfil obtenido correctamente",
    "usuario": {
        "id": "...",
        "firebaseUid": "...",
        "nombre": "Andrés",
        "apellidos": "...",
        "email": "...",
        "rol": "usuario"
    }
}
    */