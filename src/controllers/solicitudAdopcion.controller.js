
import SolicitudAdopcionModel from "../models/solicitudAdopcion.model.js";
import MascotaModel from "../models/mascota.model.js";

// ========================================
// CREAR UNA SOLICITUD DE ADOPCIÓN
// ========================================

// POST /api/v1/mascotas/:mascotaId/solicitudes
export const createSolicitud = async (req, res) => {
    try {
        const { mascotaId } = req.params;
        const { mensaje } = req.body;

        // El ID del usuario procede de la autenticación.
        const usuarioId = req.usuario.id;

        // Comprobar que la mascota existe.
        const mascota = await MascotaModel.findById(mascotaId);

        if (!mascota) {
            return res.status(404).json({
                ok: false,
                msg: "Mascota no encontrada"
            });
        }

        // Solo se pueden solicitar mascotas disponibles.
        if (mascota.estado !== "disponible") {
            return res.status(409).json({
                ok: false,
                msg: "Esta mascota no está disponible para adopción"
            });
        }

        // Comprobar si el usuario ya tiene una solicitud pendiente.
        // Esto permite que dos usuarios diferentes soliciten la misma mascota, 
        // pero impide que una misma persona envíe dos solicitudes pendientes para ella
        const solicitudPendiente = await SolicitudAdopcionModel.existsPendiente(
            usuarioId,
            mascotaId
        );

        if (solicitudPendiente) {
            return res.status(409).json({
                ok: false,
                msg: "Ya tienes una solicitud pendiente para esta mascota"
            });
        }

        // Crear la solicitud. Prisma asignará el estado pendiente.
        const solicitud = await SolicitudAdopcionModel.create({
            usuarioId,
            mascotaId,
            mensaje
        });

        return res.status(201).json({
            ok: true,
            msg: "Solicitud de adopción enviada correctamente",
            solicitud
        });

    } catch (error) {
        console.error("Error creando la solicitud:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error interno al crear la solicitud"
        });
    }
};

// ========================================
// OBTENER LAS SOLICITUDES DE UN USUARIO
// ========================================

// GET /api/v1/solicitudes/mis-solicitudes
export const getMisSolicitudes = async (req, res) => {
    try {
        const usuarioId = req.usuario.id;

        // Solo obtenemos las solicitudes del usuario autenticado.
        const solicitudes = await SolicitudAdopcionModel.findByUsuarioId(
            usuarioId
        );

        return res.status(200).json({
            ok: true,
            msg: "Solicitudes encontradas",
            total: solicitudes.length,
            solicitudes
        });

    } catch (error) {
        console.error("Error obteniendo las solicitudes del usuario:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al obtener tus solicitudes"
        });
    }
};

// ========================================
// OBTENER TODAS LAS SOLICITUDES
// ========================================

// GET /api/v1/solicitudes/admin
export const getSolicitudesAdmin = async (req, res) => {
    try {
        const solicitudes = await SolicitudAdopcionModel.findAll();

        return res.status(200).json({
            ok: true,
            msg: "Solicitudes encontradas",
            total: solicitudes.length,
            solicitudes
        });

    } catch (error) {
        console.error("Error obteniendo las solicitudes:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al obtener las solicitudes"
        });
    }
};

// ========================================
// CAMBIAR EL ESTADO DE UNA SOLICITUD
// ========================================

// PATCH /api/v1/solicitudes/:id/estado
export const updateEstadoSolicitud = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;

        // Solo permitimos aceptar o rechazar solicitudes.
        if (!["aceptada", "rechazada"].includes(estado)) {
            return res.status(400).json({
                ok: false,
                msg: "El estado debe ser aceptada o rechazada"
            });
        }

        // Comprobar que la solicitud existe.
        const solicitudActual = await SolicitudAdopcionModel.findById(id);

        if (!solicitudActual) {
            return res.status(404).json({
                ok: false,
                msg: "Solicitud no encontrada"
            });
        }

        // Solo se pueden modificar solicitudes pendientes.
        if (solicitudActual.estado !== "pendiente") {
            return res.status(409).json({
                ok: false,
                msg: "Esta solicitud ya no está pendiente"
            });
        }

        // El modelo se encarga de actualizar el estado.
        // Si se acepta, también gestiona la adopción y las demás solicitudes.
        const solicitud = await SolicitudAdopcionModel.updateEstado(id, estado);

        return res.status(200).json({
            ok: true,
            msg: estado === "aceptada"
                ? "Solicitud aceptada y mascota adoptada correctamente"
                : "Solicitud rechazada correctamente",
            solicitud
        });

    
    } catch (error) {
        console.error("Error actualizando la solicitud:", error);

        if (error.code === "P2025") {
            return res.status(404).json({
                ok: false,
                msg: "Solicitud no encontrada"
            });
        }

        // Errores relacionados con las reglas de negocio.
        if (
            error.message === "La solicitud ya no está pendiente." ||
            error.message === "La mascota ya no está disponible."
        ) {
            return res.status(409).json({
                ok: false,
                msg: error.message
            });
        }

        if (error.message === "La solicitud no existe.") {
            return res.status(404).json({
                ok: false,
                msg: error.message
            });
        }

        return res.status(500).json({
            ok: false,
            msg: "Error al actualizar la solicitud"
        });
    }
};

/*
- El controlador comprueba la petición y prepara la respuesta HTTP.
- El modelo ejecuta las operaciones de base de datos.
- La transacción del modelo garantiza que la aceptación y los cambios asociados se completen juntos.
*/