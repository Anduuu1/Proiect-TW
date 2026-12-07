
import express from "express";
import cors from "cors";

import activitatiRoutes from "./routes/activitati.js";
import categoriiRoutes from "./routes/categorii.js";
import authRoutes from "./routes/auth.js";
import profiluriRoutes from "./routes/profiluri.js";
import presenceRoutes from "./routes/presence.js";
import evenimenteRoutes from "./routes/evenimente.js";

import { requireAuth } from "./middleware/auth.js";

const app = express();

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

// Citirea datelor JSON
app.use(express.json());

// Verificarea serverului
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Rute publice de autentificare
app.use("/auth", authRoutes);

// Rute protejate pentru activități
app.use("/activitati", requireAuth, activitatiRoutes);

// Rute pentru categorii
app.use("/categorii", categoriiRoutes);

// Rute pentru profiluri
app.use("/profiluri", requireAuth, profiluriRoutes);

// Rute pentru prezența online
app.use("/presence", requireAuth, presenceRoutes);

// Rute pentru evenimente
app.use("/evenimente", requireAuth, evenimenteRoutes);

// Ruta 404
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta nu există.",
  });
});

// Tratarea erorilor
app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({
      error: "Înregistrarea asociată nu există.",
    });
  }

  const status = err.status || 500;

  res.status(status).json({
    error: status === 500 ? "Eroare internă." : err.message,
  });
});

export default app;
