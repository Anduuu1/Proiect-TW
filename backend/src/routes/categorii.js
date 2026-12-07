
import { Router } from "express";
import pool from "../db.js";

const router = Router();

// GET - toate categoriile
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nume FROM categorii ORDER BY id"
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
