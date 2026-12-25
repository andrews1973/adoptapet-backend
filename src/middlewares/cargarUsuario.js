import prisma from "../config/prisma.js";

// Buscamos el usuario en PostgreSQL.
const cargarUsuario = async (req, res, next) => {
    try {
        const usuario = await prisma.usuario.findUnique({
            where: {
                firebaseUid: req.firebaseUid
            },
            include: {
                rol: {
                    select: {
                        nombre: true
                    }
                }
            }
        });

       // console.log("Usuario recuperado por Prisma:", usuario);

        // Comprobamos que el usuario tenga un perfil en nuestra base de datos.
        if (!usuario) {
            return res.status(403).json({
                ok: false,
                msg: "No existe un perfil asociado a este usuario"
            });
        }

        // Guardamos los datos del usuario para utilizarlos en los controladores.
        //- req.firebaseUid: identificador que proporciona Firebase.
        //- req.usuario.id: identificador UUID de nuestro usuario en PostgreSQL.
        req.usuario = {
            id: usuario.id,
            firebaseUid: usuario.firebaseUid,
            nombre: usuario.nombre,
            apellidos: usuario.apellidos,
            email: usuario.email,
            rol: usuario.rol.nombre
        };

        next();

    } catch (error) {
        console.error("Error al cargar el usuario:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al obtener los datos del usuario"
        });
    }
};

export default cargarUsuario;