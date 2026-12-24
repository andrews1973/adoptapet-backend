import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import mascotaRoutes from "./routes/mascota.routes.js";
import especieRoutes from "./routes/especie.routes.js";
import solicitudAdopcionRoutes from "./routes/solicitudAdopcion.routes.js";

// Creamos la aplicación Express.
const app = express();

// Permitimos peticiones desde nuestro frontend. Frontend: http://localhost:5173 Backend: http://localhost:3000
// CORS es un mecanismo de seguridad del navegador que controla qué orígenes pueden realizar peticiones a nuestro backend.
app.use(cors({
    origin: "http://localhost:5173"
}));

// Middleware para interpretar JSON.
// express.json() debe estar antes de las rutas para que Express pueda interpretar los JSON enviados desde Postman.
app.use(express.json());

// Registramos las rutas.
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/mascotas", mascotaRoutes);
app.use("/api/v1/especies", especieRoutes);
app.use("/api/v1/solicitudes", solicitudAdopcionRoutes);

export default app;

/*
POST	/api/v1/solicitudes/mascotas/:mascotaId
GET	    /api/v1/solicitudes/mis-solicitudes
GET	    /api/v1/solicitudes/admin
PATCH	/api/v1/solicitudes/:id/estado
*/