import cloudinary from "../config/cloudinary.js";

// Subir una imagen a Cloudinary.
const subirImagenCloudinary = (archivo) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "adoptapet/mascotas",
                resource_type: "image"
            },
            (error, resultado) => {
                if (error) {
                    return reject(error);
                }

                resolve(resultado.secure_url);
            }
        );

        stream.end(archivo.buffer);
    });
};

export default subirImagenCloudinary;