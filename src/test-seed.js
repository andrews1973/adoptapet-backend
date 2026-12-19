//pnpm exec node src/test-seed.js
import prisma from "./config/prisma.js";

const comprobarSeed = async () => {

    try {

        const roles = await prisma.rol.findMany();
        const especies = await prisma.especie.findMany();

        console.log("ROLES:");
        console.table(roles);

        console.log("ESPECIES:");
        console.table(especies);

    } catch (error) {

        console.error("Error comprobando el seed:", error);

    } finally {

        await prisma.$disconnect();

    }

};

comprobarSeed();