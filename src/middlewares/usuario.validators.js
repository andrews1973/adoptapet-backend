import { body } from "express-validator";

// Comprobar que solo se envían campos permitidos.
const validarCamposPermitidos = (camposPermitidos) => {
    return body().custom((datos) => {

        if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
            throw new Error("El cuerpo de la petición debe ser un objeto");
        }

        const camposRecibidos = Object.keys(datos);

        const camposNoPermitidos = camposRecibidos.filter(
            (campo) => !camposPermitidos.includes(campo)
        );

        if (camposNoPermitidos.length > 0) {
            throw new Error(
                `Campos no permitidos: ${camposNoPermitidos.join(", ")}`
            );
        }

        return true;
    });
};

// Validaciones para registrar un usuario.
export const validarRegistroUsuario = [
    validarCamposPermitidos([
        "nombre",
        "apellidos",
        "email",
        "telefono"
    ]),

    body("nombre")
        .trim()
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .isLength({ max: 100 })
        .withMessage("El nombre no puede superar los 100 caracteres"),

    body("apellidos")
        .trim()
        .notEmpty()
        .withMessage("Los apellidos son obligatorios")
        .isLength({ max: 100 })
        .withMessage("Los apellidos no pueden superar los 100 caracteres"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("El email es obligatorio")
        .isEmail()
        .withMessage("El email no tiene un formato válido")
        .isLength({ max: 255 })
        .withMessage("El email no puede superar los 255 caracteres"),

    body("telefono")
        .optional({ values: "falsy" })
        .trim()
        .isLength({ max: 20 })
        .withMessage("El teléfono no puede superar los 20 caracteres")
];