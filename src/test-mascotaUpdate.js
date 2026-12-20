// pnpm exec node src/test-mascotaUpdate.js

import MascotaModel from "./models/mascota.model.js";

const probarUpdate = async () => {
    try {
        // Recuperamos la mascota que hemos creado.
        const mascotas = await MascotaModel.findAll(); // buscamos todas

        const id = mascotas[0].id; // primera, del array guardamos su id

        // Actualizamos sus datos.
        const mascotaActualizada = await MascotaModel.update(id, {
            nombre: "Luna actualizada",
            raza: "Labrador Retriever"
        });

        console.log("Mascota actualizada:");
        console.log(mascotaActualizada);

    } catch (error) {
        console.error("Error al actualizar mascota:", error);
    }
};

probarUpdate();