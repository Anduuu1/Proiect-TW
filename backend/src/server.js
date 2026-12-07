
import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import pool from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

// Verificăm existența secretului JWT înainte de pornirea serverului.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error(
    "JWT_SECRET lipsește sau e prea scurt (minimum 32 de caractere)."
  );
  process.exit(1);
}

async function startServer() {
  try {
    // Verificăm dacă baza de date este disponibilă.
    await pool.query("SELECT 1");

    console.log("Conexiunea la MariaDB a fost realizată cu succes!");

    app.listen(PORT, () => {
      console.log(`UniHub API pornit pe http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Nu s-a putut conecta la MariaDB:", error.message);
    process.exit(1);
  }
}

startServer();
