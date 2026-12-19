// SE PUEDE BORRAR ESTE ARCHIVO ERA PARA PROBAR LA CONEXION
// pnpm exec node src/test-db.js
import prisma from "./config/prisma.js";

const comprobarConexion = async () => {

    try {

        // Consultamos PostgreSQL.
        const resultado = await prisma.$queryRaw`SELECT NOW() AS fecha`;

        console.log("Conexión con PostgreSQL correcta:");
        console.log(resultado);

    } catch (error) {

        console.error("Error al conectar con PostgreSQL:", error);

    } finally {

        // Cerramos la conexión.
        await prisma.$disconnect();

    }

};

comprobarConexion();