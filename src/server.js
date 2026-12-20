// Cargamos las variables de entorno.
import "dotenv/config";
// Este archivo será el encargado de arrancar poner en marcha el servidor HTTP en vez de app.js
// Recuperamos la aplicación Express que hemos exportado desde app.js.
import app from "./app.js";

// Definimos el puerto.
const PORT = process.env.PORT || 3000;

// Arrancamos el servidor.
app.listen(PORT, () => {

    console.log(`Servidor funcionando en http://localhost:${PORT}`);

});
/*

¿Por qué es útil separarlos?
más adelante queremos probar nuestra aplicación con herramientas de testing. Nos interesa poder importar Express sin arrancar automáticamente el servidor.

Esta separación facilita las pruebas y mantiene el código organizado.

Si app.js ejecutase también app.listen(), al importar la aplicación para realizar pruebas, 
estaríamos arrancando el servidor innecesariamente.

Al separarlos podemos:
- Importar app.js para probar rutas y funcionalidades.
- Ejecutar server.js cuando queramos arrancar el servidor.
- Mantener la configuración de Express independiente del arranque.
Es una separación de responsabilidades. En packgejson hacemos:
"scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
}
- pnpm dev: arranca el servidor utilizando Nodemon, que lo reinicia cuando detecta cambios.
- pnpm start: arranca el servidor normalmente, sin Nodemon
*/