import { auth } from "../config/firebaseAdmin.js";

// Verificamos el token de Firebase.
const verificarToken = async (req, res, next) => {
    try {
        // Recuperamos el token del encabezado Authorization.
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                ok: false,
                msg: "No se ha proporcionado un token de autenticación"
            });
        }

        // Extraemos el token.
        const token = authorization.split(" ")[1];

        // Verificamos el token con Firebase Admin.
        const decodedToken = await auth.verifyIdToken(token);

        // Guardamos el UID del usuario para utilizarlo en los controladores.
        req.firebaseUid = decodedToken.uid;

        next();

    } catch (error) {
        console.error("Error al verificar el token:", error);

        return res.status(401).json({
            ok: false,
            msg: "Token no válido o expirado"
        });
    }
};

export default verificarToken;