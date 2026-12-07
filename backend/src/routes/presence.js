
import { Router } from "express";
import pool from "../db.js";

const router = Router();

// Actualizează ultima activitate a utilizatorului autentificat
router.post("/heartbeat", async (req, res, next) => {
  try {
    await pool.execute(
      `UPDATE users
       SET last_seen_at = NOW()
       WHERE id = ?`,
      [req.user.id]
    );

    res.json({ status: "online" });
  } catch (error) {
    next(error);
  }
});

// Returnează numărul membrilor online
router.get("/online", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT COUNT(*) AS total
       FROM users
       WHERE last_seen_at >= NOW() - INTERVAL 90 SECOND`
    );

    res.json({
      total: Number(rows[0].total),
    });
  } catch (error) {
    next(error);
  }
});

// Returnează lista membrilor online
router.get("/members", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT id, nume, avatar_url
       FROM users
       WHERE last_seen_at >= NOW() - INTERVAL 90 SECOND
       ORDER BY nume ASC`
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
