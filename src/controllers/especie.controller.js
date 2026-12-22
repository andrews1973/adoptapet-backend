
import EspecieModel from "../models/especie.model.js";

// ========================================
// OBTENER TODAS LAS ESPECIES
// ========================================

export const getEspecies = async (req, res) => {
    try {
        const especies = await EspecieModel.findAll();

        return res.status(200).json({
            ok: true,
            msg: "Especies encontradas",
            especies,
        });

    } catch (error) {
        console.error("Error obteniendo las especies:", error);

        return res.status(500).json({
            ok: false,
            msg: "Error al obtener las especies",
        });
    }
};
