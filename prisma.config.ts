// Cargamos las variables del archivo .env.
import "dotenv/config";

import { defineConfig, env } from "prisma/config";

// Configuración de Prisma.
export default defineConfig({

    // Ubicación del esquema.
    schema: "prisma/schema.prisma",

    // Ubicación de las migraciones.
    migrations: {
        path: "prisma/migrations"
    },

    // Conexión a PostgreSQL.
    datasource: {
        url: env("DATABASE_URL")
    }

});