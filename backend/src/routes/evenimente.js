
import { Router } from "express";
import pool from "../db.js";

const router = Router();

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function valideazaEveniment(body, partial = false) {
  const erori = [];
  const date = {};

  if (!partial || Object.hasOwn(body, "titlu")) {
    const titlu = String(body.titlu ?? "").trim();

    if (!titlu || titlu.length > 150) {
      erori.push("Titlul este obligatoriu și trebuie să aibă maximum 150 de caractere.");
    } else {
      date.titlu = titlu;
    }
  }

  for (const camp of ["descriere", "locatie"]) {
    if (!partial || Object.hasOwn(body, camp)) {
      const valoare = String(body[camp] ?? "").trim();

      if (camp === "locatie" && !valoare) {
        erori.push("Locația este obligatorie.");
      } else if (valoare.length > (camp === "locatie" ? 255 : 5000)) {
        erori.push(`Câmpul ${camp} este prea lung.`);
      } else {
        date[camp] = valoare || null;
      }
    }
  }

  for (const camp of ["starts_at", "ends_at"]) {
    if (!partial || Object.hasOwn(body, camp)) {
      const valoare = body[camp];
      const data = new Date(valoare);

      if (!valoare || Number.isNaN(data.getTime())) {
        erori.push(`Data ${camp} este invalidă.`);
      } else {
        date[camp] = data;
      }
    }
  }

  if (date.starts_at && date.ends_at && date.ends_at <= date.starts_at) {
    erori.push("Data de încheiere trebuie să fie după data de început.");
  }

  return { erori, date };
}

const SELECT_EVENIMENTE = `
  SELECT
    e.id,
    e.created_by,
    e.titlu,
    e.descriere,
    e.locatie,
    e.starts_at,
    e.ends_at,
    e.created_at,
    u.nume AS creator_nume,
    COUNT(DISTINCT ep.user_id) AS participanti,
    MAX(CASE WHEN ep.user_id = ? THEN 1 ELSE 0 END) AS este_inscris
  FROM events e
  JOIN users u ON u.id = e.created_by
  LEFT JOIN event_participants ep ON ep.event_id = e.id
`;

// GET - toate evenimentele
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `${SELECT_EVENIMENTE}
       GROUP BY e.id
       ORDER BY e.starts_at ASC`,
      [req.user.id]
    );

    res.json(rows.map((row) => ({
      ...row,
      participanti: Number(row.participanti),
      este_inscris: Boolean(row.este_inscris),
      este_creator: Number(row.created_by) === Number(req.user.id),
    })));
  } catch (error) {
    next(error);
  }
});

// GET - detaliile unui eveniment
router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ error: "ID invalid." });
    }

    const [rows] = await pool.execute(
      `${SELECT_EVENIMENTE}
       WHERE e.id = ?
       GROUP BY e.id`,
      [req.user.id, id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Evenimentul nu există." });
    }

    const row = rows[0];

    res.json({
      ...row,
      participanti: Number(row.participanti),
      este_inscris: Boolean(row.este_inscris),
      este_creator: Number(row.created_by) === Number(req.user.id),
    });
  } catch (error) {
    next(error);
  }
});

// POST - creare eveniment
router.post("/", async (req, res, next) => {
  try {
    const { erori, date } = valideazaEveniment(req.body ?? {});

    if (erori.length) {
      return res.status(400).json({ error: erori.join(" ") });
    }

    const [result] = await pool.execute(
      `INSERT INTO events
        (created_by, titlu, descriere, locatie, starts_at, ends_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        date.titlu,
        date.descriere,
        date.locatie,
        date.starts_at,
        date.ends_at,
      ]
    );

    const [rows] = await pool.execute(
      `${SELECT_EVENIMENTE}
       WHERE e.id = ?
       GROUP BY e.id`,
      [req.user.id, result.insertId]
    );

    res.status(201).json({
      ...rows[0],
      participanti: Number(rows[0].participanti),
      este_inscris: Boolean(rows[0].este_inscris),
      este_creator: true,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH - editare eveniment propriu
router.patch("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ error: "ID invalid." });
    }

    const { erori, date } = valideazaEveniment(req.body ?? {}, true);

    if (erori.length) {
      return res.status(400).json({ error: erori.join(" ") });
    }

    const [existing] = await pool.execute(
      "SELECT id FROM events WHERE id = ? AND created_by = ?",
      [id, req.user.id]
    );

    if (!existing.length) {
      return res.status(404).json({
        error: "Evenimentul nu există sau nu îți aparține.",
      });
    }

    const campuri = [];
    const valori = [];

    for (const camp of [
      "titlu",
      "descriere",
      "locatie",
      "starts_at",
      "ends_at",
    ]) {
      if (Object.hasOwn(date, camp)) {
        campuri.push(`${camp} = ?`);
        valori.push(date[camp]);
      }
    }

    if (campuri.length) {
      await pool.execute(
        `UPDATE events
         SET ${campuri.join(", ")}
         WHERE id = ? AND created_by = ?`,
        [...valori, id, req.user.id]
      );
    }

    const [rows] = await pool.execute(
      `${SELECT_EVENIMENTE}
       WHERE e.id = ?
       GROUP BY e.id`,
      [req.user.id, id]
    );

    const row = rows[0];

    res.json({
      ...row,
      participanti: Number(row.participanti),
      este_inscris: Boolean(row.este_inscris),
      este_creator: true,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE - ștergere eveniment propriu
router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ error: "ID invalid." });
    }

    const [result] = await pool.execute(
      "DELETE FROM events WHERE id = ? AND created_by = ?",
      [id, req.user.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        error: "Evenimentul nu există sau nu îți aparține.",
      });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

// POST - înscriere la eveniment
router.post("/:id/join", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ error: "ID invalid." });
    }

    const [events] = await pool.execute(
      "SELECT id FROM events WHERE id = ?",
      [id]
    );

    if (!events.length) {
      return res.status(404).json({ error: "Evenimentul nu există." });
    }

    await pool.execute(
      `INSERT IGNORE INTO event_participants (event_id, user_id)
       VALUES (?, ?)`,
      [id, req.user.id]
    );

    res.json({ message: "Te-ai înscris la eveniment." });
  } catch (error) {
    next(error);
  }
});

// DELETE - retragere de la eveniment
router.delete("/:id/join", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ error: "ID invalid." });
    }

    const [result] = await pool.execute(
      `DELETE FROM event_participants
       WHERE event_id = ? AND user_id = ?`,
      [id, req.user.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        error: "Nu ești înscris la acest eveniment.",
      });
    }

    res.json({ message: "Te-ai retras de la eveniment." });
  } catch (error) {
    next(error);
  }
});

// GET - lista participanților la un eveniment
router.get("/:id/participanti", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ error: "ID invalid." });
    }

    const [rows] = await pool.execute(
      `SELECT u.id, u.nume, u.avatar_url
       FROM event_participants ep
       JOIN users u ON u.id = ep.user_id
       WHERE ep.event_id = ?
       ORDER BY ep.joined_at ASC`,
      [id]
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
