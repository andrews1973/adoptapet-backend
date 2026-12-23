
// Construir los filtros y la paginación recibidos desde la URL.
export const construirFiltrosMascotas = (query, todosLosEstados = false) => {
    const {
        nombre,
        especieId,
        sexo,
        tamano,
        edadMin,
        edadMax,
        microchip,
        estado,
        pagina = 1,
        limite = 9
    } = query;

    // Filtros de búsqueda.
    const filtros = {};

    if (nombre !== undefined) {
        filtros.nombre = nombre.trim();
    }

    if (especieId !== undefined) {
        filtros.especieId = Number(especieId);
    }

    if (sexo !== undefined) {
        filtros.sexo = sexo;
    }

    if (tamano !== undefined) {
        filtros.tamano = tamano;
    }

    if (microchip !== undefined) {
        filtros.microchip = microchip;
    }

    if (edadMin !== undefined) {
        filtros.edadMin = Number(edadMin);
    }

    if (edadMax !== undefined) {
        filtros.edadMax = Number(edadMax);
    }

    // El catálogo público muestra disponibles por defecto.
    // Administración puede consultar todos los estados.
    if (todosLosEstados) {
        filtros.todosLosEstados = true;
    }

    if (estado !== undefined) {
        filtros.estado = estado;
    }

    // Parámetros de paginación.
    const paginacion = {
        pagina: Number(pagina),
        limite: Number(limite)
    };

    return { filtros, paginacion };
};
