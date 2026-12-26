

import MascotaModel from "../models/mascota.model.js";
import { construirFiltrosMascotas } from "../helpers/mascota.helper.js";
import subirImagenCloudinary from "../services/imagen.service.js";

// ========================================
// OBTENER TODAS LAS MASCOTAS
// ========================================

// Obtener mascotas disponibles con filtros opcionales.
// GET /api/v1/mascotas?especieId=1&sexo=hembra
// GET /api/v1/mascotas?pagina=1&limite=9
export const getMascotas = async (req, res) => {
    try {
        const { filtros, paginacion } = construirFiltrosMascotas(req.query);

        // Obtenemos las mascotas de la página y el total de registros.
        const resultado = await MascotaModel.findAll(filtros, paginacion);

        // Calculamos el número total de páginas.
        const totalPaginas = Math.ceil(resultado.total / paginacion.limite);

        return res.status(200).json({
            ok: true,
            msg: "Mascotas encontradas",
            total: resultado.total,
            pagina: paginacion.pagina,
            limite: paginacion.limite,
            totalPaginas,
            mascotas: resultado.mascotas
        });

    } catch (error) {
        console.error("Error obteniendo las mascotas:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al obtener las mascotas"
        });
    }
};

// ========================================
// OBTENER TODAS LAS MASCOTAS PARA ADMINISTRACIÓN
// ========================================

// Obtener mascotas de todos los estados con filtros opcionales.
// GET /api/v1/mascotas/admin
// GET /api/v1/mascotas/admin?estado=inactiva
// Este controlador no crea otra consulta Prisma. 
// Llama al mismo findAll() que utiliza el catálogo, pero le pasa todosLosEstados: true
export const getMascotasAdmin = async (req, res) => {
    try {
        const { filtros, paginacion } = construirFiltrosMascotas(
            req.query,
            true
        );
        // Obtenemos las mascotas de la página y el total de registros.
        const resultado = await MascotaModel.findAll(filtros, paginacion);

        // Calculamos el número total de páginas.
        const totalPaginas = Math.ceil(resultado.total / paginacion.limite);

        return res.status(200).json({
            ok: true,
            msg: "Mascotas encontradas",
            total: resultado.total,
            pagina: paginacion.pagina,
            limite: paginacion.limite,
            totalPaginas,
            mascotas: resultado.mascotas
        });

    } catch (error) {
        console.error("Error obteniendo las mascotas para administración:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al obtener las mascotas"
        });
    }
};

// ========================================
// OBTENER UNA MASCOTA POR ID
// ========================================

export const getMascotaById = async (req, res) => {
    try {
        const { id } = req.params;

        const mascota = await MascotaModel.findById(id);

        if (!mascota) {
            return res.status(404).json({
                ok: false,
                msg: "Mascota no encontrada"
            });
        }

        return res.status(200).json({
            ok: true,
            msg: "Mascota encontrada",
            mascota
        });

    } catch (error) {
        console.error("Error obteniendo la mascota:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};

// ========================================
// CREAR UNA MASCOTA
// ========================================

// Crear una nueva mascota.
export const createMascota = async (req, res) => {
    try {
        const {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            fechaNacimiento,
            descripcion,
            microchip
        } = req.body;

        // Comprobar que la especie existe.
        const especieExiste = await MascotaModel.existsEspecie(especieId);

        if (!especieExiste) {
            return res.status(400).json({
                ok: false,
                msg: "La especie indicada no existe"
            });
        }

        // Comprobar si el microchip ya está registrado.
        if (microchip) {
            const microchipExiste = await MascotaModel.existsMicrochip(microchip);

            if (microchipExiste) {
                return res.status(409).json({
                    ok: false,
                    msg: "Ya existe una mascota registrada con ese microchip"
                });
            }
        }

        // Subimos la imagen a Cloudinary si se ha enviado.
        const imagenUrl = req.file
            ? await subirImagenCloudinary(req.file)
            : null;

        const datosMascota = {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            fechaNacimiento: fechaNacimiento ? new Date(fechaNacimiento) : null,
            descripcion,
            imagenUrl,
            microchip: microchip || null
        };

        const mascota = await MascotaModel.create(datosMascota);

        return res.status(201).json({
            ok: true,
            msg: "Mascota creada correctamente",
            mascota
        });

    } catch (error) {
        console.error("Error creando la mascota:", error);

        // Prisma P2002: se ha intentado guardar un valor único duplicado.
        if (error.code === "P2002") {
            return res.status(409).json({
                ok: false,
                msg: "El microchip o el código de identificación ya están registrados"
            });
        }

        return res.status(500).json({
            ok: false,
            msg: "Error interno al crear la mascota"
        });
    }
};

// ========================================
// ACTUALIZAR UNA MASCOTA
// ========================================

export const updateMascota = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            microchip,
            fechaNacimiento,
            descripcion,
            estado
        } = req.body;

        // Comprobamos que la mascota existe.
        const mascotaActual = await MascotaModel.findById(id);

        if (!mascotaActual) {
            return res.status(404).json({
                ok: false,
                msg: "Mascota no encontrada"
            });
        }

        // Comprobamos la especie solo si se quiere modificar.
        if (especieId !== undefined) {
            const especieExiste = await MascotaModel.existsEspecie(especieId);

            if (!especieExiste) {
                return res.status(400).json({
                    ok: false,
                    msg: "La especie seleccionada no existe"
                });
            }
        }

        // Comprobamos el microchip solo si se quiere modificar.
        if (
            microchip !== undefined &&
            microchip !== mascotaActual.microchip &&
            microchip !== null
        ) {
            const microchipExiste = await MascotaModel.existsMicrochip(microchip);

            if (microchipExiste) {
                return res.status(409).json({
                    ok: false,
                    msg: "Ya existe otra mascota registrada con ese microchip"
                });
            }
        }

        // Subimos la nueva imagen a Cloudinary si se ha enviado.
        const imagenUrl = req.file
            ? await subirImagenCloudinary(req.file)
            : undefined;

        // Construimos los datos que vamos a actualizar.
        const datosMascota = {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            microchip,
            fechaNacimiento: fechaNacimiento !== undefined
                ? fechaNacimiento ? new Date(fechaNacimiento) : null
                : undefined,
            descripcion,
            imagenUrl,
            estado
        };

        // Eliminamos los campos que no se han enviado.
        Object.keys(datosMascota).forEach((campo) => {
            if (datosMascota[campo] === undefined) {
                delete datosMascota[campo];
            }
        });

        const mascota = await MascotaModel.update(id, datosMascota);

        return res.status(200).json({
            ok: true,
            msg: "Mascota actualizada correctamente",
            mascota
        });

    } catch (error) {
        console.error("Error actualizando la mascota:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                ok: false,
                msg: "Mascota no encontrada"
            });
        }

        // Prisma P2002: se ha intentado guardar un microchip duplicado.
        if (error.code === "P2002") {
            return res.status(409).json({
                ok: false,
                msg: "Ya existe otra mascota registrada con ese microchip"
            });
        }

        return res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};

// ========================================
// DAR DE BAJA UNA MASCOTA
// ========================================

export const deleteMascota = async (req, res) => {
    try {
        const { id } = req.params;

        const mascota = await MascotaModel.delete(id);

        return res.status(200).json({
            ok: true,
            msg: "Mascota dada de baja correctamente",
            mascota
        });

    } catch (error) {
        console.error("Error dando de baja la mascota:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                ok: false,
                msg: "Mascota no encontrada"
            });
        }

        return res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};
