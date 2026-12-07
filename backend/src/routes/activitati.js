import { Router } from "express";
import pool from "../db.js";
import { parseId, valideazaActivitate } from "../validation.js";

const router = Router();

function mapActivitate(row) {
  return {
    id: row.id,
    titlu: row.titlu,
    gata: Boolean(row.gata),
    prioritate: row.prioritate,
    categorie_id: row.categorie_id,
    categorie: row.categorie_nume,
    data_activitatii: row.data_activitatii,
  };
}

// Toate operațiile sunt limitate la utilizatorul autentificat.
const SELECT_ACTIVITATI = `
  SELECT
    a.id,
    a.titlu,
    a.gata,
    a.prioritate,
    a.categorie_id,
    a.data_activitatii,
    c.nume AS categorie_nume
  FROM activitati a
  LEFT JOIN categorii c ON a.categorie_id = c.id
  WHERE a.user_id = ?
`;

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `${SELECT_ACTIVITATI} ORDER BY a.data_activitatii ASC, a.id ASC`,
      [req.user.id]
    );

    res.json(rows.map(mapActivitate));
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) return res.status(400).json({ error: "ID invalid." });

    const [rows] = await pool.execute(
      `${SELECT_ACTIVITATI} AND a.id = ?`,
      [req.user.id, id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Activitatea nu există." });
    }

    res.json(mapActivitate(rows[0]));
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { erori, date } = valideazaActivitate(req.body ?? {});

    if (erori.length) {
      return res.status(400).json({ error: erori.join("; ") });
    }

    const {
      titlu,
      gata = false,
      prioritate = "medie",
      categorie_id = null,
      data_activitatii,
    } = date;

    const [result] = await pool.execute(
      `INSERT INTO activitati
        (user_id, categorie_id, titlu, gata, prioritate, data_activitatii)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, categorie_id, titlu, gata, prioritate, data_activitatii]
    );

    const [rows] = await pool.execute(
      `${SELECT_ACTIVITATI} AND a.id = ?`,
      [req.user.id, result.insertId]
    );

    res.status(201).json(mapActivitate(rows[0]));
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) return res.status(400).json({ error: "ID invalid." });

    const { erori, date } = valideazaActivitate(req.body ?? {}, { partial: true });

    if (erori.length) {
      return res.status(400).json({ error: erori.join("; ") });
    }

    const [existing] = await pool.execute(
      `SELECT id FROM activitati WHERE id = ? AND user_id = ?`,
      [id, req.user.id]
    );

    if (!existing.length) {
      return res.status(404).json({ error: "Activitatea nu există." });
    }

    const campuri = [];
    const valori = [];

    for (const camp of [
      "titlu",
      "gata",
      "prioritate",
      "categorie_id",
      "data_activitatii",
    ]) {
      if (Object.hasOwn(date, camp)) {
        campuri.push(`${camp} = ?`);
        valori.push(date[camp]);
      }
    }

    if (campuri.length) {
      await pool.execute(
        `UPDATE activitati SET ${campuri.join(", ")}
         WHERE id = ? AND user_id = ?`,
        [...valori, id, req.user.id]
      );
    }

    const [rows] = await pool.execute(
      `${SELECT_ACTIVITATI} AND a.id = ?`,
      [req.user.id, id]
    );

    res.json(mapActivitate(rows[0]));
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) return res.status(400).json({ error: "ID invalid." });

    const [result] = await pool.execute(
      `DELETE FROM activitati WHERE id = ? AND user_id = ?`,
      [id, req.user.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: "Activitatea nu există." });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
