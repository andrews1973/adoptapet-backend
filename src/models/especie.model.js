// hacemos model, controller, routes para permitir construir el selector dinámicamente
// solo es para esto: proporcionar los datos necesarios para construir el selector
// no hacemos CRUD
import prisma from "../config/prisma.js";

const EspecieModel = {
    // Obtener todas las especies.
    async findAll() {
        return await prisma.especie.findMany({
            orderBy: {
                id: "asc",
            },
        });
    },
};

export default EspecieModel;
