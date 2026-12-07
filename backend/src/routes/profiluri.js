
import { Router } from "express";
import pool from "../db.js";

const router = Router();

// Transformă datele din baza de date în formatul frontend-ului
function mapProfil(row) {
  return {
    id: row.id,
    nume: row.nume,
    descriere: row.descriere,
    avatar_url: row.avatar_url,
    created_at: row.created_at,
  };
}

// GET - afișează toți membrii
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT id, nume, descriere, avatar_url, created_at
       FROM users
       ORDER BY nume ASC`
    );

    res.json(rows.map(mapProfil));
  } catch (error) {
    next(error);
  }
});

// GET - afișează profilul unui membru
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "ID invalid.",
      });
    }

    const [rows] = await pool.execute(
      `SELECT id, nume, descriere, avatar_url, created_at
       FROM users
       WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        error: "Profilul nu există.",
      });
    }

    res.json(mapProfil(rows[0]));
  } catch (error) {
    next(error);
  }
});

// PATCH - utilizatorul își modifică propriul profil
router.patch("/me", async (req, res, next) => {
  try {
    const { nume, descriere, avatar_url } = req.body ?? {};

    if (
      nume === undefined &&
      descriere === undefined &&
      avatar_url === undefined
    ) {
      return res.status(400).json({
        error: "Nu ai trimis date pentru modificare.",
      });
    }

    if (
      nume !== undefined &&
      (typeof nume !== "string" ||
        nume.trim().length === 0 ||
        nume.trim().length > 100)
    ) {
      return res.status(400).json({
        error: "Numele trebuie să aibă între 1 și 100 de caractere.",
      });
    }

    if (
      descriere !== undefined &&
      descriere !== null &&
      (typeof descriere !== "string" || descriere.length > 2000)
    ) {
      return res.status(400).json({
        error: "Descrierea nu poate depăși 2000 de caractere.",
      });
    }

    if (
      avatar_url !== undefined &&
      avatar_url !== null &&
      (typeof avatar_url !== "string" || avatar_url.length > 500)
    ) {
      return res.status(400).json({
        error: "Adresa avatarului este invalidă.",
      });
    }

    if (avatar_url) {
      try {
        const url = new URL(avatar_url);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Protocol invalid");
        }
      } catch {
        return res.status(400).json({
          error: "Avatarul trebuie să fie o adresă URL validă.",
        });
      }
    }

    const campuri = [];
    const valori = [];

    if (nume !== undefined) {
      campuri.push("nume = ?");
      valori.push(nume.trim());
    }

    if (descriere !== undefined) {
      campuri.push("descriere = ?");
      valori.push(descriere?.trim() || null);
    }

    if (avatar_url !== undefined) {
      campuri.push("avatar_url = ?");
      valori.push(avatar_url?.trim() || null);
    }

    await pool.execute(
      `UPDATE users
       SET ${campuri.join(", ")}
       WHERE id = ?`,
      [...valori, req.user.id]
    );

    const [rows] = await pool.execute(
      `SELECT id, nume, descriere, avatar_url, created_at
       FROM users
       WHERE id = ?`,
      [req.user.id]
    );

    res.json(mapProfil(rows[0]));
  } catch (error) {
    next(error);
  }
});

export default router;
