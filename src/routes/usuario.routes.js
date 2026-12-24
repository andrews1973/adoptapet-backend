import { Router } from "express";

// Controladores.
import { registrarUsuario } from "../controllers/usuario.controller.js";

// Middleware de validación.
import { validarCampos } from "../middlewares/validarCampos.js";
import { validarRegistroUsuario } from "../middlewares/usuario.validators.js";

// Middlewares de autenticación.
import verificarToken from "../middlewares/verificarToken.js";

const router = Router();

// Registrar el perfil de un usuario autenticado con Firebase.
router.post(
    "/registro",
    verificarToken,
    validarRegistroUsuario,
    validarCampos,
    registrarUsuario
);

export default router;