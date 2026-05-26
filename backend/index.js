require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// Get all records
app.get("/api/records", (req, res) => {
  const records = db
    .prepare(
      `
        SELECT id, date, work_type AS workType, quantity, unit, performer
        FROM work_records
        ORDER BY date DESC
      `,
    )
    .all();

  res.json(records);
});

// Get record by id
app.get("/api/records/:id", (req, res) => {
  const { id } = req.params;

  const record = db
    .prepare(
      `
        SELECT id, date, work_type AS workType, quantity, unit, performer
        FROM work_records WHERE id = ?
      `,
    )
    .get(id);

  if (!record) {
    return res.status(404).json({ error: "Запись не найдена" });
  }

  res.json(record);
});

// Create record
app.post("/api/records", (req, res) => {
  const { date, workType, quantity, unit, performer } = req.body;

  if (!date || !workType || quantity == null || !unit || !performer) {
    return res.status(400).json({ error: "Все поля обязательны" });
  }

  const stmt = db.prepare(`
    INSERT INTO work_records (date, work_type, quantity, unit, performer)
    VALUES (?, ?, ?, ?, ?)
  `);
  const info = stmt.run(date, workType, quantity, unit, performer);

  const newRecord = db
    .prepare(
      `
        SELECT id, date, work_type AS workType, quantity, unit, performer
        FROM work_records WHERE id = ?
      `,
    )
    .get(info.lastInsertRowid);

  res.status(201).json(newRecord);
});

// Update record
app.put("/api/records/:id", (req, res) => {
  const { id } = req.params;
  const { date, workType, quantity, unit, performer } = req.body;

  if (!date || !workType || quantity == null || !unit || !performer) {
    return res.status(400).json({ error: "Все поля обязательны" });
  }

  const stmt = db.prepare(`
    UPDATE work_records
    SET date=?, work_type=?, quantity=?, unit=?, performer=?
    WHERE id=?
  `);
  const info = stmt.run(date, workType, quantity, unit, performer, id);

  if (info.changes === 0) {
    return res.status(404).json({ error: "Запись не найдена" });
  }

  const updatedRecord = db
    .prepare(
      `
        SELECT id, date, work_type AS workType, quantity, unit, performer
        FROM work_records WHERE id = ?
      `,
    )
    .get(id);

  res.json(updatedRecord);
});

// Delete record
app.delete("/api/records/:id", (req, res) => {
  const { id } = req.params;

  const stmt = db.prepare("DELETE FROM work_records WHERE id = ?");
  const info = stmt.run(id);

  if (info.changes === 0) {
    return res.status(404).json({ error: "Запись не найдена" });
  }

  res.status(200).json({ success: true });
});

// Get all work types
app.get("/api/work-types", (req, res) => {
  const types = db.prepare("SELECT id, name, unit FROM work_types").all();
  res.json(types);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
