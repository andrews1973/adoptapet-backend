// Cargamos las variables del archivo .env.
import "dotenv/config";

import { defineConfig, env } from "prisma/config";

// Configuración de Prisma.
export default defineConfig({
    schema: "prisma/schema.prisma",

    migrations: {
        path: "prisma/migrations",

        // Comando para ejecutar los datos iniciales.
        seed: "node prisma/seed.js"
    },

    datasource: {
        url: env("DATABASE_URL")
    }
});