import prisma from "../config/prisma.js";
import { randomBytes } from "node:crypto";

const MascotaModel = {
    // Obtener todas las mascotas. prisma: nuestra instancia de Prisma Client, mascota: representa el modelo Mascota de schema.prisma.
    // NO fecha_alta  fechaAlta  DateTime  @default(now()) @map("fecha_alta") @db.Timestamptz
    // Prisma utiliza el nombre del campo definido en schema.prisma.
    // El atributo @map("fecha_alta") solamente indica que en PostgreSQL la columna se llama fecha_alta
    // NO HAGO TRY CATH EN EL MODELO
    /*
            Podemos dejar que Prisma lance el error directamente y capturarlo en el controlado 
            Como nuestra función es async, si Prisma produce un error, nuestra función también devuelve una promesa rechazada.
            El error no desaparece por no tener try/catch. Se propaga automáticamente.
            dejaMOS que el error se propague y el controlador lo captura y lo muestra. Así evitamos duplicar código y mantenemos las responsabilidades separadas.
    */
    async findAll(filtros = {}, paginacion = {}) {
        const { especieId, sexo, tamano, edadMin, edadMax } = filtros;
        const { pagina = 1, limite = 9 } = paginacion;

        // Los nombres de filtros los he decido yo, 
        // no son Los nombres utilizados dentro de where que deben corresponder a los campos de Prisma en schema.prisma 
        // Los nombres físicos de PostgreSQL pueden ser diferentes gracias a @map()

        // Construimos los filtros de Prisma, creamos un objeto le llamamos where.
        const where = {
            estado: "disponible", // where es el objeto que Prisma utiliza para construir las condiciones de búsqueda en PostgreSQL
        };

        // comprueba si hemos recibido un filtro de especie y, si es así, lo añade a la consulta de Prisma
        if (especieId !== undefined) {
            where.especieId = especieId;
        }

        if (sexo !== undefined) {
            where.sexo = sexo;
        }

        if (tamano !== undefined) {
            where.tamano = tamano;
        }

        // Filtramos por edad cuando se reciben límites.
        if (edadMin !== undefined || edadMax !== undefined) {
            where.fechaNacimiento = {};

            const hoy = new Date();

            if (edadMin !== undefined) {
                const fechaLimite = new Date(hoy);
                fechaLimite.setFullYear(fechaLimite.getFullYear() - edadMin);

                where.fechaNacimiento.lte = fechaLimite;
            }

            if (edadMax !== undefined) {
                const fechaLimite = new Date(hoy);
                fechaLimite.setFullYear(fechaLimite.getFullYear() - edadMax - 1);

                where.fechaNacimiento.gt = fechaLimite;
            }
        }

        // Calculamos cuántos registros debemos saltar para llegar a la página solicitada.
        const skip = (pagina - 1) * limite;

        // Ejecutamos las dos consultas simultáneamente.
        const [mascotas, total] = await Promise.all([
            prisma.mascota.findMany({
                where,
                include: { // include: Recupera información relacionada con otra tabla, como un join, queremos la relación con la especie
                    especie: { // especie: es el nombre de la relación definida en nuestro modelo Prisma
                        select: { // select: permite elegir qué campos queremos recuperar.
                            nombre: true, // necesitamos el nombre de la especie perro gato...
                        },
                    },
                },
                orderBy: {
                    fechaAlta: "desc",
                },
                skip, // Número de registros que saltamos.
                take: limite, // Número máximo de registros que recuperamos.
            }),

            // Contamos todos los registros que cumplen los filtros, sin aplicar la paginación.
            prisma.mascota.count({
                where,
            }),
        ]);

        // Devolvemos las mascotas de la página y el total de registros encontrados.
        return {
            mascotas,
            total,
        };
    },

    // Comprobar si existe una especie.
    async existsEspecie(especieId) {
        const especie = await prisma.especie.findUnique({
            where: {
                id: especieId,
            },
        });

        return especie !== null;
    },

    // Comprobar si ya existe un microchip.
    async existsMicrochip(microchip) {
        const mascota = await prisma.mascota.findUnique({
            where: {
                microchip: microchip,
            },
        });

        return mascota !== null;
    },

    // Obtener una mascota por su ID. findUnique(): devuelve un único registro o null si no existe. id String @id @default(uuid()) @db.Uuid es unico
    // incluyendo su especie, el nombre, de la tabla especies.
    async findById(id) {
        return await prisma.mascota.findUnique({
            where: {
                id: id,
            },
            include: {
                especie: {
                    select: {
                        nombre: true,
                    },
                },
            },
        });
    },

    // Crear una nueva mascota.
    // No enviamos id: Prisma genera automáticamente el UUID.
    // No enviamos fechaAlta: PostgreSQL utiliza el valor predeterminado now().
    // No enviamos estado: tiene el valor predeterminado disponible.
    async create(datosMascota) {
        // Generamos un código interno único para la mascota porque podria tener mismas caracteristicas incluso nombre y ser otra mascota
        const codigoIdentificacion = `ADP-${new Date().getFullYear()}-${randomBytes(6).toString("hex").toUpperCase()}`;

        return await prisma.mascota.create({
            data: {
                ...datosMascota,
                codigoIdentificacion,
                ...(datosMascota.microchip && {
                    microchip: datosMascota.microchip,
                }),
            },
        });
    },

    // Actualizar una mascota. No hace falta enviar todos los campos. Prisma solamente actualizará los que incluyamos en data.
    async update(id, datosMascota) {
        return await prisma.mascota.update({
            where: {
                id: id,
            },
            data: datosMascota,
        });
    },

    // Dar de baja una mascota, en lugar de eliminar físicamente el registro modifica su estado a inactiva.
    async delete(id) {
        return await prisma.mascota.update({
            where: {
                id: id,
            },
            data: {
                estado: "inactiva",
            },
        });
    },
};

export default MascotaModel;

/*
[
    {
        id: "uuid...",
        nombre: "Luna",
        especieId: 1,
        raza: "Labrador",
        sexo: "hembra",
        tamano: "grande",
        // ...
    }
]
*/

