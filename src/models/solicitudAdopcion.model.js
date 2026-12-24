
import prisma from "../config/prisma.js";

const SolicitudAdopcionModel = {

    // Crear una solicitud de adopción.
    async create(datosSolicitud) {
        return await prisma.solicitudAdopcion.create({
            data: datosSolicitud,
        });
    },

    // Comprobar si el usuario ya tiene una solicitud pendiente para esa mascota.
    async existsPendiente(usuarioId, mascotaId) {
        const solicitud = await prisma.solicitudAdopcion.findFirst({
            where: {
                usuarioId,
                mascotaId,
                estado: "pendiente",
            },
        });

        return solicitud !== null;
    },

    // Obtener todas las solicitudes para administración.
    async findAll() {
        return await prisma.solicitudAdopcion.findMany({
            include: {
                usuario: {
                    select: {
                        id: true,
                        nombre: true,
                        apellidos: true,
                        email: true,
                        telefono: true,
                    },
                },
                mascota: {
                    include: {
                        especie: {
                            select: {
                                nombre: true,
                            },
                        },
                    },
                },
            },
            orderBy: {
                fechaSolicitud: "desc",
            },
        });
    },

    // Obtener las solicitudes de un usuario concreto.
    async findByUsuarioId(usuarioId) {
        return await prisma.solicitudAdopcion.findMany({
            where: {
                usuarioId,
            },
            include: {
                mascota: {
                    include: {
                        especie: {
                            select: {
                                nombre: true,
                            },
                        },
                    },
                },
            },
            orderBy: {
                fechaSolicitud: "desc",
            },
        });
    },

    // Obtener una solicitud por su ID.
    async findById(id) {
        return await prisma.solicitudAdopcion.findUnique({
            where: {
                id,
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nombre: true,
                        apellidos: true,
                        email: true,
                        telefono: true,
                    },
                },
                mascota: true,
            },
        });
    },

    // Actualizar el estado de una solicitud.
    async updateEstado(id, estado) {

        // Si se rechaza, comprobamos primero que siga pendiente.
        if (estado === "rechazada") {
            const solicitud = await prisma.solicitudAdopcion.findUnique({
                where: { id },
            });

            if (!solicitud) {
                throw new Error("La solicitud no existe.");
            }

            if (solicitud.estado !== "pendiente") {
                throw new Error("La solicitud ya no está pendiente.");
            }

            return await prisma.solicitudAdopcion.update({
                where: { id },
                data: { estado },
            });
        }

        // Si se acepta, todas las operaciones deben completarse juntas.

        // Si se acepta la adopcion, todas las operaciones deben completarse juntas.
        /*
        Aceptar solicitud de adpcion del animal
        Marcar el animal como adoptado
        Rechazar otras solicitudes que haya
        */

        // Una transacción es un conjunto de operaciones sobre la base de datos que se ejecutan como si fueran una única operación
        //Si todas las operaciones salen bien, se guardan los cambios.
        //Si alguna operación falla, ROLLBACK, se deshacen todos los cambios realizados durante esa transacción.
        // transacción interactiva de prisma
        return await prisma.$transaction(async (tx) => { // indica a Prisma que queremos iniciar una transacción.

            // Comprobamos que la solicitud existe y está pendiente.
            const solicitud = await tx.solicitudAdopcion.findUnique({ // utilizamos tx y no prisma en las cosnsultas
                where: {
                    id,
                },
            });

            if (!solicitud) {
                throw new Error("La solicitud no existe.");
            }

            if (solicitud.estado !== "pendiente") {
                throw new Error("La solicitud ya no está pendiente.");
            }

            // Comprobamos que la mascota sigue disponible.
            const mascota = await tx.mascota.findUnique({
                where: {
                    id: solicitud.mascotaId,
                },
            });

            if (!mascota || mascota.estado !== "disponible") {
                throw new Error("La mascota ya no está disponible.");
            }

            // Aceptamos la solicitud.
            const solicitudAceptada = await tx.solicitudAdopcion.update({
                where: {
                    id,
                },
                data: {
                    estado: "aceptada",
                },
            });

            // Marcamos la mascota como adoptada.
            await tx.mascota.update({
                where: {
                    id: solicitud.mascotaId,
                },
                data: {
                    estado: "adoptada",
                },
            });

            // Rechazamos las demás solicitudes pendientes de esa mascota.
            await tx.solicitudAdopcion.updateMany({
                where: {
                    mascotaId: solicitud.mascotaId,
                    id: {
                        not: id,
                    },
                    estado: "pendiente",
                },
                data: {
                    estado: "rechazada",
                },
            });

            return solicitudAceptada;
        });
    },
};

export default SolicitudAdopcionModel;
