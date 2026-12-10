const Database = require("better-sqlite3")

const db = new Database("database.db")

db.pragma("foreign_keys = ON")

db.exec(`
    CREATE TABLE IF NOT EXISTS sinners (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        identity_id INTEGER,
        ego_id INTEGER,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (identity_id) REFERENCES identities (id) ON DELETE CASCADE,
        FOREIGN KEY (ego_id) REFERENCES egos (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS identities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        keyword TEXT NOT NULL,
        keystatus TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    
    CREATE TABLE IF NOT EXISTS egos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        dangerlvl TEXT NOT NULL,
        keystatus TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
    `)

module.exports = db