const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "workrecords.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS work_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    unit TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS work_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    work_type TEXT NOT NULL,
    quantity REAL NOT NULL,
    unit TEXT NOT NULL,
    performer TEXT NOT NULL
  );
`);

const count = db.prepare("SELECT COUNT(*) AS cnt FROM work_types").get();
if (count.cnt === 0) {
  const insert = db.prepare(
    "INSERT INTO work_types (name, unit) VALUES (?, ?)",
  );
  insert.run("Кладка перегородок", "м³");
  insert.run("Монтаж опалубки", "м²");
  insert.run("Бетонирование", "м³");
  insert.run("Армирование", "кг");
}

module.exports = db;
