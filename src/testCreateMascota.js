// OJO QUE SE CREA NO EJECUTAR VARIAS VECES
// pnpm exec node src/testCreateMascota.js

import MascotaModel from "./models/mascota.model.js";

const probarCreate = async () => {
    try {
        const nuevaMascota = await MascotaModel.create({
            nombre: "Luna",
            especieId: 1,
            raza: "Labrador",
            sexo: "hembra",
            tamano: "mediano",
            descripcion: "Perra cariñosa y juguetona."
        });

        console.log("Mascota creada correctamente:");
        console.log(nuevaMascota);

    } catch (error) {
        console.error("Error al crear mascota:", error);
    }
};

probarCreate();