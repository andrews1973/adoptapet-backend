import prisma from "../src/config/prisma.js";

// Datos iniciales de la aplicación.
const roles = [
    { nombre: "usuario" },
    { nombre: "admin" }
];

const especies = [
    { nombre: "perro" },
    { nombre: "gato" },
    { nombre: "conejo" },
    { nombre: "ave" },
    { nombre: "otro" }
];

// Insertamos los datos iniciales.
const ejecutarSeed = async () => {

    try {

        // Insertamos los roles.
        for (const rol of roles) {
            //-upsert Si el registro no existe, lo crea. Si ya existe, lo actualiza, pdemos usar pnpm prisma db seed  varias veces y no pasa nada
            await prisma.rol.upsert({
                where: {
                    nombre: rol.nombre
                },
                update: {},
                create: rol
            });

        }

        // Insertamos las especies.
        for (const especie of especies) {

            await prisma.especie.upsert({
                where: {
                    nombre: especie.nombre
                },
                update: {},
                create: especie
            });

        }

        console.log("Seed ejecutado correctamente.");

    } catch (error) {

        console.error("Error ejecutando el seed:", error);

        process.exitCode = 1;

    } finally {

        await prisma.$disconnect();

    }

};

ejecutarSeed();