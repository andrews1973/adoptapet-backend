import prisma from "../config/prisma.js";

class UsuarioModel {

    // Crear el perfil de un usuario registrado en Firebase.
    static async create(datosUsuario) {
        return await prisma.usuario.create({
            data: {
                firebaseUid: datosUsuario.firebaseUid,
                nombre: datosUsuario.nombre,
                apellidos: datosUsuario.apellidos,
                email: datosUsuario.email,
                telefono: datosUsuario.telefono || null,

                // Asignamos siempre el rol usuario.
                rol: {
                    connect: {
                        nombre: "usuario"
                    }
                }
            },
            select: {
                id: true,
                firebaseUid: true,
                nombre: true,
                apellidos: true,
                email: true,
                telefono: true,
                rol: {
                    select: {
                        nombre: true
                    }
                },
                fechaRegistro: true
            }
        });
    }

        // Buscar un usuario por su UID de Firebase.
    static async findByFirebaseUid(firebaseUid) {
        return await prisma.usuario.findUnique({
            where: {
                firebaseUid
            }
        });
    }
}

export default UsuarioModel;
/*
- Guarda el UID de Firebase.
- Guarda los datos personales en PostgreSQL.
- Relaciona el perfil con el rol usuario.
- Devuelve los datos del perfil sin contraseñas.
*/