import express from "express";

import healthRoutes from "./routes/health.routes.js";
import mascotaRoutes from "./routes/mascota.routes.js";

// Creamos la aplicación Express.
const app = express();

// Middleware para interpretar JSON.
// express.json() debe estar antes de las rutas para que Express pueda interpretar los JSON enviados desde Postman.
app.use(express.json());

// Registramos las rutas.
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/mascotas", mascotaRoutes);

export default app;