import express from "express";

import healthRoutes from "./routes/health.routes.js";

// Creamos la aplicación Express.
const app = express();

// Middleware para interpretar JSON.
app.use(express.json());

// Registramos las rutas.
app.use("/api/v1/health", healthRoutes);

export default app;