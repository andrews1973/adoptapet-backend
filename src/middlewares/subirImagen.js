import multer from "multer";

// Guardamos temporalmente la imagen en memoria.
const storage = multer.memoryStorage();

// Configuramos la recepción de imágenes.
const subirImagen = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // Máximo 5 MB.
    },
    fileFilter: (req, file, callback) => {

        // Comprobamos que el archivo sea una imagen.
        if (!file.mimetype.startsWith("image/")) {
            return callback(new Error("El archivo debe ser una imagen"));
        }

        callback(null, true);
    }
});

export default subirImagen;

/*
- Recibe la imagen enviada desde React.
- La mantiene temporalmente en memoria, sin guardarla en nuestro servidor.
- Limita su tamaño a 5 MB.
- Rechaza archivos que no sean imágenes.
*/