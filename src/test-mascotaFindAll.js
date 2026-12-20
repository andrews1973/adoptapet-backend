// pnpm exec node src/test-mascotaFindAll.js
import MascotaModel from "./models/mascota.model.js";

const probarMascotas = async () => {
    try {
        const mascotas = await MascotaModel.findAll();

        console.log("Mascotas encontradas:");
        console.log(mascotas);

        //console.table(mascotas);

    } catch (error) {
        console.error("Error al obtener mascotas:", error);
    }
};

probarMascotas();