//pnpm dev y http://localhost:3000/api/v1/health junto a health.routes.js
import prisma from "../config/prisma.js";

// Comprueba la conexión con PostgreSQL.
export const comprobarEstado = async (req, res) => {

    try {

        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            ok: true,
            mensaje: "API de AdoptaPet funcionando correctamente",
            database: "connected"
        });

    } catch (error) {

        console.error("Error comprobando la base de datos:", error);

        res.status(503).json({
            ok: false,
            mensaje: "No se puede conectar con la base de datos",
            database: "disconnected"
        });

    }

};