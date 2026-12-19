// app.js se encarga de configurar nuestra aplicación Express.
import express from "express";

// Creamos la aplicación Express.
const app = express();

// Ruta principal.
app.get("/", (req, res) => {

    res.send("Bienvenido a la API de AdoptaPet");

});

// Exportamos la aplicación para poder utilizarla desde otros archivos. (server.js)
export default app;
