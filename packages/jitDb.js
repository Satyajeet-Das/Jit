const path = require("path");
const fs = require("fs");
const os = require("os");

// Simply require better-sqlite3 - it will be found via normal module resolution
// For Electron, it must be rebuilt in the app/ui context before running
const Database = require("better-sqlite3");

const dbDir = process.env.JIT_DB_DIR || path.join(os.homedir(), ".jit");
const dbPath = path.join(dbDir, "app.db");

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const initStmt = `
CREATE TABLE IF NOT EXISTS config (
  id INTEGER PRIMARY KEY,
  username TEXT,
  email TEXT
);
CREATE TABLE IF NOT EXISTS entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  message TEXT NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES config(id)
);
`;

const db = new Database(dbPath);
db.exec(initStmt);

const ensureDefaultConfig = () => {
  const count = db.prepare("SELECT COUNT(*) AS count FROM config").get().count;
  if (count === 0) {
    db.prepare("INSERT INTO config (id, username, email) VALUES (1, ?, ?)").run(
      "Local User",
      ""
    );
  }
};

module.exports = {
  db,
  dbPath,
  ensureDefaultConfig
};
