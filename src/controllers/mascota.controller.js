
import MascotaModel from "../models/mascota.model.js";

// ========================================
// OBTENER TODAS LAS MASCOTAS
// ========================================

export const getMascotas = async (req, res) => {
    try {
        // Buscamos todas las mascotas.
        const mascotas = await MascotaModel.findAll();

        return res.status(200).json({
            ok: true,
            msg: "Mascotas encontradas",
            mascotas
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};

// ========================================
// OBTENER UNA MASCOTA POR ID
// ========================================

export const getMascotaById = async (req, res) => {
    try {
        // Recuperamos el ID de los parámetros de la URL.
        const { id } = req.params;

        // Buscamos la mascota.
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
        console.log(error);

        return res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};

// ========================================
// CREAR UNA MASCOTA
// ========================================

export const createMascota = async (req, res) => {
    try {
        // Recuperamos los datos enviados en el body.
        const {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            fechaNacimiento,
            descripcion,
            imagenUrl
        } = req.body;

        // Comprobamos los campos obligatorios.
        if (!nombre || !especieId || !sexo || !tamano || !descripcion) {
            return res.status(400).json({
                ok: false,
                msg: "Faltan campos obligatorios"
            });
        }

        // Creamos la mascota.
        const mascota = await MascotaModel.create({
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            fechaNacimiento: fechaNacimiento
                ? new Date(fechaNacimiento)
                : null,
            descripcion,
            imagenUrl
        });

        return res.status(201).json({
            ok: true,
            msg: "Mascota creada correctamente",
            mascota
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};

// ========================================
// ACTUALIZAR UNA MASCOTA
// ========================================

export const updateMascota = async (req, res) => {
    try {
        // Recuperamos el ID de la URL.
        const { id } = req.params;

        // Recuperamos los datos que queremos actualizar.
        const {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            fechaNacimiento,
            descripcion,
            imagenUrl,
            estado
        } = req.body;

        // Construimos el objeto con los datos recibidos.
        const datosMascota = {
            nombre,
            especieId,
            raza,
            sexo,
            tamano,
            fechaNacimiento: fechaNacimiento !== undefined
                ? fechaNacimiento ? new Date(fechaNacimiento) : null
                : undefined,
            descripcion,
            imagenUrl,
            estado
        };

        // Eliminamos las propiedades que no se han enviado.
        Object.keys(datosMascota).forEach((campo) => {
            if (datosMascota[campo] === undefined) {
                delete datosMascota[campo];
            }
        });

        // Actualizamos la mascota.
        const mascota = await MascotaModel.update(id, datosMascota);

        return res.status(200).json({
            ok: true,
            msg: "Mascota actualizada correctamente",
            mascota
        });

    } catch (error) {
        console.log(error);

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

// ========================================
// ELIMINAR UNA MASCOTA
// ========================================

export const deleteMascota = async (req, res) => {
    try {
        // Recuperamos el ID de la URL.
        const { id } = req.params;

        // Eliminamos la mascota.
        const mascota = await MascotaModel.delete(id);

        return res.status(200).json({
            ok: true,
            msg: "Mascota eliminada correctamente",
            mascota
        });

    } catch (error) {
        console.log(error);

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
