
import UsuarioModel from "../models/usuario.model.js";

// Registrar el perfil de un usuario.
export const registrarUsuario = async (req, res) => {
    try {
        const { nombre, apellidos, email, telefono } = req.body;

        // Recuperamos el UID verificado por Firebase.
        const firebaseUid = req.firebaseUid;

        // Comprobamos si ya existe un perfil asociado al UID.
        const usuarioExistente = await UsuarioModel.findByFirebaseUid(firebaseUid);

        if (usuarioExistente) {
            return res.status(409).json({
                ok: false,
                msg: "Este usuario ya tiene un perfil registrado"
            });
        }

        // Creamos el perfil en PostgreSQL.
        const usuario = await UsuarioModel.create({
            firebaseUid,
            nombre,
            apellidos,
            email,
            telefono
        });

        return res.status(201).json({
            ok: true,
            msg: "Usuario registrado correctamente",
            usuario
        });

    } catch (error) {
        console.error("Error al registrar el usuario:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al registrar el usuario"
        });
    }
};

// Obtener el perfil del usuario autenticado.
export const obtenerPerfilUsuario = (req, res) => {
    return res.status(200).json({
        ok: true,
        msg: "Perfil obtenido correctamente",
        usuario: req.usuario
    });
};


