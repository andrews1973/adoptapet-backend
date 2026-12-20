import prisma from "../config/prisma.js";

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
    async findAll() {
        return await prisma.mascota.findMany({
            orderBy: {
                fechaAlta: "desc",
            },
        });
    },

    // Obtener una mascota por su ID. findUnique(): devuelve un único registro o null si no existe. id String @id @default(uuid()) @db.Uuid es unico
    async findById(id) {
        return await prisma.mascota.findUnique({
            where: {
                id: id,
            },
        });
    },
    // Crear una nueva mascota.
    // No enviamos id: Prisma genera automáticamente el UUID
    // No enviamos fechaAlta: PostgreSQL utiliza el valor predeterminado now()
    // No enviamos estado: tiene el valor predeterminado disponible, estado EstadoMascota @default(disponible)
    async create(datosMascota) {
        return await prisma.mascota.create({
            data: datosMascota, // contendrá los campos que queremos guardar en PostgreSQL.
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

    async delete(id) {
        return await prisma.mascota.delete({
            where: {
                id: id,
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
