
import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

// Creamos el adaptador para PostgreSQL.
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

// Creamos una única instancia de Prisma Client.
// queremos reutilizar la misma conexión de Prisma desde nuestros controladores y servicios, 
// en lugar de crear una nueva instancia cada vez que consultemos la base de datos.
const prisma = new PrismaClient({
    adapter
});

// Exportamos la instancia para utilizarla en toda la API.
export default prisma;
