// Comprobamos que el usuario tenga permisos de administrador.
const verificarAdmin = (req, res, next) => {

    if (req.usuario.rol !== "admin") {
        return res.status(403).json({
            ok: false,
            msg: "No tienes permisos para realizar esta acción"
        });
    }

    next();
};

export default verificarAdmin;