// pnpm exec node src/test-mascotaid.js
import MascotaModel from "./models/mascota.model.js";

const probarMascota = async () => {
    try {
        const mascota = await MascotaModel.findById(
            "fb76c683-03f0-4712-ac59-aa2522c6130f"
        );

        console.log("Mascota encontrada:");
        console.log(mascota);

    } catch (error) {
        console.error("Error al obtener mascota:", error);
    }
};

probarMascota();