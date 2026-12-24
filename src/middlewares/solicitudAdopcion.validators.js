
import { body, param } from "express-validator";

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

// Validar el UUID de una solicitud.
export const validarIdSolicitud = [
    param("id")
        .isUUID()
        .withMessage("El ID de la solicitud no es válido")
];

// Validar el UUID de la mascota al crear una solicitud.
export const validarIdMascotaSolicitud = [
    param("mascotaId")
        .isUUID()
        .withMessage("El ID de la mascota no es válido")
];

// Validaciones para crear una solicitud.
export const validarCrearSolicitud = [
    validarCamposPermitidos(["mensaje"]),

    body("mensaje")
        .optional({ values: "falsy" })
        .trim()
        .isLength({ max: 1000 })
        .withMessage("El mensaje no puede superar los 1000 caracteres")
];

// Validaciones para cambiar el estado de una solicitud.
export const validarActualizarEstadoSolicitud = [
    validarCamposPermitidos(["estado"]),

    body("estado")
        .notEmpty()
        .withMessage("El estado es obligatorio")
        .isIn(["aceptada", "rechazada"])
        .withMessage("El estado debe ser aceptada o rechazada")
];

/*
evitamos que el usuario pueda:
- Crear solicitudes en nombre de otra persona.
- Aceptarse automáticamente una solicitud.
- Manipular los estados de las solicitudes
*/