const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'app.db');

// Ensure the database file exists
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, '');
}


// Initialize the journal entries table if it doesn't exist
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


module.exports = db;