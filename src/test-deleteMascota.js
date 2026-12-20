
// pnpm exec node src/test-deleteMascota.js

import MascotaModel from "./models/mascota.model.js";

const probarDelete = async () => {
    try {
        // Recuperamos todas las mascotas.
        const mascotas = await MascotaModel.findAll();

        if (mascotas.length === 0) {
            console.log("No hay mascotas para eliminar.");
            return;
        }

        const id = mascotas[0].id;

        // Eliminamos la primera mascota.
        const mascotaEliminada = await MascotaModel.delete(id);

        console.log("Mascota eliminada:");
        console.log(mascotaEliminada);

    } catch (error) {
        console.error("Error al eliminar mascota:", error);
    }
};

probarDelete();