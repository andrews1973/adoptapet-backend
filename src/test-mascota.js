import MascotaModel from "./models/mascota.model.js";

try {
    const resultado = await MascotaModel.findAll(
        {},
        {
            pagina: 2,
            limite: 1,
        }
    );

    console.log("Total de mascotas:", resultado.total);
    console.log("Mascotas de la página:", resultado.mascotas.length);
    console.log("Resultado:", resultado.mascotas);

} catch (error) {
    console.error("Error al consultar mascotas:", error);
}