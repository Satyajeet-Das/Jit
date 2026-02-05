import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);
const { db, dbPath, ensureDefaultConfig } = require("../../../packages/jitDb");

const getEntries = () => {
  const stmt = db.prepare(
    "SELECT e.id, e.message, e.timestamp, c.username FROM entries e LEFT JOIN config c ON e.user_id = c.id ORDER BY e.timestamp DESC"
  );
  return stmt.all();
};

const addEntry = (message) => {
  if (typeof message !== "string" || message.trim().length === 0) {
    throw new Error("Entry message cannot be empty.");
  }
  ensureDefaultConfig();
  const userId = 1;
  const timestamp = new Date().toISOString();
  const stmt = db.prepare(
    "INSERT INTO entries (user_id, message, timestamp) VALUES (?, ?, ?)"
  );
  const info = stmt.run(userId, message.trim(), timestamp);
  return {
    id: info.lastInsertRowid,
    message: message.trim(),
    timestamp
  };
};

const getConfig = () => {
  return db.prepare("SELECT id, username, email FROM config WHERE id = 1").get();
};

const setConfig = ({ username, email }) => {
  if (typeof username !== "string" || username.trim().length < 3) {
    throw new Error("Username must be at least 3 characters long.");
  }
  if (typeof email !== "string" || !email.includes("@")) {
    throw new Error("Email must be a valid email address.");
  }
  const stmt = db.prepare(
    "INSERT OR REPLACE INTO config (id, username, email) VALUES (1, ?, ?)"
  );
  stmt.run(username.trim(), email.trim());
  return getConfig();
};

const getStorageInfo = () => {
  let sizeBytes = 0;
  try {
    sizeBytes = fs.statSync(dbPath).size;
  } catch {
    sizeBytes = 0;
  }
  const totalEntries = db
    .prepare("SELECT COUNT(*) AS count FROM entries")
    .get().count;
  const storageUsed = `${(sizeBytes / (1024 * 1024)).toFixed(2)} MB`;
  return {
    path: dbPath,
    totalEntries,
    storageUsed
  };
};

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    },
    title: "jit",
    
  });

  // Load React dev server
  win.loadURL("http://localhost:5173");
//   win.loadFile(path.join(__dirname, "../dist/index.html"));
}

app.whenReady().then(() => {
  ipcMain.handle("jit:getEntries", () => getEntries());
  ipcMain.handle("jit:addEntry", (_event, message) => addEntry(message));
  ipcMain.handle("jit:getConfig", () => getConfig());
  ipcMain.handle("jit:setConfig", (_event, config) => setConfig(config));
  ipcMain.handle("jit:getStorageInfo", () => getStorageInfo());

  createWindow();
});
