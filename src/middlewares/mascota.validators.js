
import { body, param, query } from "express-validator";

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

// Validar el UUID recibido en la URL.
export const validarIdMascota = [
    param("id")
        .isUUID()
        .withMessage("El ID de la mascota no es válido")
];

// Validaciones para crear una mascota.
export const validarCrearMascota = [
    // El cliente no puede controlar el ID, la fecha de alta ni el estado.
    validarCamposPermitidos([
        "nombre",
        "especieId",
        "raza",
        "sexo",
        "tamano",
        "microchip",
        "fechaNacimiento",
        "descripcion",
        "imagenUrl"
    ]),

    body("nombre")
        .trim()
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .isLength({ max: 100 })
        .withMessage("El nombre no puede superar los 100 caracteres"),

    body("especieId")
        .notEmpty()
        .withMessage("La especie es obligatoria")
        .isInt({ min: 1 })
        .withMessage("La especie debe ser un identificador válido")
        .toInt(),

    body("raza")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 100 })
        .withMessage("La raza no puede superar los 100 caracteres"),

    body("sexo")
        .isIn(["macho", "hembra"])
        .withMessage("El sexo debe ser macho o hembra"),

    body("tamano")
        .isIn(["pequeno", "mediano", "grande"])
        .withMessage("El tamaño no es válido"),

    body("microchip")
        .optional({ nullable: true })
        .trim()
        .isLength({ min: 1, max: 30 })
        .withMessage("El microchip debe tener entre 1 y 30 caracteres"),

    body("fechaNacimiento")
        .optional({ nullable: true })
        .isISO8601()
        .withMessage("La fecha de nacimiento no es válida")
        .custom((fecha) => {
            if (new Date(fecha) > new Date()) {
                throw new Error("La fecha de nacimiento no puede ser futura");
            }

            return true;
        }),

    body("descripcion")
        .trim()
        .notEmpty()
        .withMessage("La descripción es obligatoria"),

    body("imagenUrl")
        .optional({ nullable: true })
        .isURL()
        .withMessage("La URL de la imagen no es válida")
];

// Validaciones para actualizar una mascota.
export const validarActualizarMascota = [
    validarCamposPermitidos([
        "nombre",
        "especieId",
        "raza",
        "sexo",
        "tamano",
        "microchip",
        "fechaNacimiento",
        "descripcion",
        "imagenUrl",
        "estado"
    ]),

    // Evitar actualizaciones con el body vacío.
    body().custom((datos) => {
        if (Object.keys(datos ?? {}).length === 0) {
            throw new Error("Debes enviar al menos un campo para actualizar");
        }

        return true;
    }),

    body("nombre")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("El nombre no puede estar vacío")
        .isLength({ max: 100 })
        .withMessage("El nombre no puede superar los 100 caracteres"),

    body("especieId")
        .optional()
        .isInt({ min: 1 })
        .withMessage("La especie debe ser un identificador válido")
        .toInt(),

    body("raza")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 100 })
        .withMessage("La raza no puede superar los 100 caracteres"),

    body("sexo")
        .optional()
        .isIn(["macho", "hembra"])
        .withMessage("El sexo debe ser macho o hembra"),

    body("tamano")
        .optional()
        .isIn(["pequeno", "mediano", "grande"])
        .withMessage("El tamaño no es válido"),

    body("microchip")
        .optional({ nullable: true })
        .trim()
        .isLength({ min: 1, max: 30 })
        .withMessage("El microchip debe tener entre 1 y 30 caracteres"),

    body("fechaNacimiento")
        .optional({ nullable: true })
        .isISO8601()
        .withMessage("La fecha de nacimiento no es válida")
        .custom((fecha) => {
            if (new Date(fecha) > new Date()) {
                throw new Error("La fecha de nacimiento no puede ser futura");
            }

            return true;
        }),

    body("descripcion")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("La descripción no puede estar vacía"),

    body("imagenUrl")
        .optional({ nullable: true })
        .isURL()
        .withMessage("La URL de la imagen no es válida"),

    body("estado")
        .optional()
        .isIn(["disponible", "adoptada", "inactiva"])
        .withMessage("El estado de la mascota no es válido")
];

// Validaciones de los filtros del catálogo público y del listado administrativo.
export const validarFiltrosMascotas = [
    query("nombre")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("El nombre de búsqueda no puede estar vacío")
        .isLength({ max: 100 })
        .withMessage("La búsqueda no puede superar los 100 caracteres"),

    query("especieId")
        .optional()
        .isInt({ min: 1 })
        .withMessage("El identificador de especie no es válido")
        .toInt(),

    query("sexo")
        .optional()
        .isIn(["macho", "hembra"])
        .withMessage("El sexo debe ser macho o hembra"),

    query("tamano")
        .optional()
        .isIn(["pequeno", "mediano", "grande"])
        .withMessage("El tamaño no es válido"),

    query("microchip")
        .optional()
        .isIn(["si", "no"])
        .withMessage("El filtro de microchip no es válido"),

    query("estado")
        .optional()
        .isIn(["disponible", "adoptada", "inactiva"])
        .withMessage("El estado de la mascota no es válido"),

    query("edadMin")
        .optional()
        .isInt({ min: 0, max: 30 })
        .withMessage("La edad mínima debe ser un entero entre 0 y 30")
        .toInt(),

    query("edadMax")
        .optional()
        .isInt({ min: 0, max: 30 })
        .withMessage("La edad máxima debe ser un entero entre 0 y 30")
        .toInt(),

    // Validaciones de paginación.
    query("pagina")
        .optional()
        .isInt({ min: 1 })
        .withMessage("La página debe ser un entero mayor o igual que 1")
        .toInt(),

    query("limite")
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage("El límite debe ser un entero entre 1 y 50")
        .toInt(),

    query().custom((datos) => {
        const { edadMin, edadMax } = datos;

        if (
            edadMin !== undefined &&
            edadMax !== undefined &&
            Number(edadMin) > Number(edadMax)
        ) {
            throw new Error(
                "La edad mínima no puede ser superior a la edad máxima"
            );
        }

        return true;
    })
];
