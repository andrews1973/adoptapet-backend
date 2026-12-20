
import { validationResult } from "express-validator";
/*
    es una función de la librería express-validator en Node.js/Express 
    que extrae los errores generados por los middlewares de validación en 
    una petición HTTP (req) y los devuelve dentro de un objeto Result.
    .mapped() o .array() para mapear los errores
*/

// Comprueba si existen errores de validación.
export const validarCampos = (req, res, next) => {
    const errores = validationResult(req);

    if (!errores.isEmpty()) {
        return res.status(400).json({
            ok: false,
            msg: "Error en la validación de los datos",
            errores: errores.mapped()
        });
    }

    next();
};
/*
1. validationResult(req) recoge los errores generados por las reglas de validación.
2. errores.isEmpty() comprueba si hay errores.
3. Si los hay, devuelve un HTTP 400 con los detalles.
4. Si todo es correcto, next() continúa con el siguiente middleware o controlador

mapped() → accedes a los errores por nombre de campo.
array() → recorres todos los errores independientemente del campo.
agrupados por nombre de campo. Si queremos obtener solo el mensaje:
errores.mapped().id.msg
const mensajes = errores.array().map(error => error.msg);
Así no dependes de que el campo se llame id, nombre, descripcion o cualquier otro
*/