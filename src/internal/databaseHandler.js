import Database from "better-sqlite3";
import { createHash } from "node:crypto";

function getConfigColumn(value){
    let field_name = "";
    if (typeof value == "boolean"){
      field_name = "boolean";
    } else if (typeof value == "number"){
      field_name = "number"
    } else {
      field_name = "generic"
    }
    return field_name;
}

export class AnihubDatabase {
  
  /*
  * 
  *     Create a entire database if it does not exist
  *     and initialize vars.
  * 
  */

  constructor(dbPath) {
    this.dbPath = dbPath;
    console.log("Starting database.");
    this.db = new Database(this.dbPath, { verbose: console.log })
    this.db.pragma('journal_mode = WAL');
    this.db.pragma('foreign_keys = ON');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY,
        command_id CHAR(32) NOT NULL UNIQUE,
        command_data TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        keyvisual_url TEXT NOT NULL,
        nsfw INTEGER NOT NULL CHECK (nsfw IN (0,1)),
        type TEXT NOT NULL CHECK (type IN ('anime', 'manga'))
      );
      
      CREATE TABLE IF NOT EXISTS history (
        id INTEGER PRIMARY KEY,
        command_id CHAR(32) NOT NULL UNIQUE,
        command_data TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        keyvisual_url TEXT NOT NULL,
        nsfw INTEGER NOT NULL CHECK (nsfw IN (0,1)),
        type TEXT NOT NULL CHECK (type IN ('anime', 'manga')),
        last_access INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS watched (
        id INTEGER PRIMARY KEY,
        command_id CHAR(32) NOT NULL UNIQUE,
        command_data TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        keyvisual_url TEXT NOT NULL,
        nsfw INTEGER NOT NULL CHECK (nsfw IN (0,1)),
        type TEXT NOT NULL CHECK (type IN ('anime', 'manga')),
        total_time INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS config (
        id INTEGER PRIMARY KEY,
        config_name TEXT NOT NULL UNIQUE,
        boolean INTEGER CHECK (boolean IN (0,1)),
        number REAL,
        generic TEXT,
        type TEXT NOT NULL CHECK (type IN ('boolean', 'number', 'generic'))
      );
      CREATE INDEX IF NOT EXISTS idx_favorites_type ON favorites(type);
      CREATE INDEX IF NOT EXISTS idx_history_last_access ON history(last_access DESC);
      CREATE INDEX IF NOT EXISTS idx_watched_type ON watched(type);
    `);
  }

  /*
    Hardware accelerated md5 generator.
  */
  md5(content) {
    return createHash("md5").update(content).digest("hex");
  }

  /*
  *     Store the anime/manga data on favorite table. 
  */
  storeFavorite(command_id, command_data, name, keyvisual_url, nsfw, type) {
    return this.db.prepare(`
          INSERT OR IGNORE INTO favorites ( command_id, command_data, name, keyvisual_url, nsfw, type ) VALUES ( ?, ?, ?, ?, ?, ? );
      `).run(command_id, command_data, name, keyvisual_url, nsfw, type);
  }

  /*
  *     Searchs anime/manga data on favorite table. 
  */
  searchFavorite(command_id, type) {
    return this.db.prepare(`
          SELECT * FROM favorites WHERE command_id = ? AND type = ?;
      `).get(command_id, type);
  }

  /*
  *     Store the anime/manga data on history table. 
  */
  storeHistory(command_id, command_data, name, keyvisual_url, nsfw, type, timestamp) {
    return this.db.prepare(` 
      INSERT INTO history ( command_id, command_data, name, keyvisual_url, nsfw, type, last_access ) VALUES (?, ?, ?, ?, ?, ?, ?) 
      ON CONFLICT(command_id)
      DO UPDATE SET last_access = excluded.last_access;`).run(command_id, command_data, name, keyvisual_url, nsfw, type, timestamp);
  }

  /* Create a new configuration. */
  createConfig(config_name, type){
    return this.db.prepare("INSERT INTO config (config_name, type) VALUE ?").run(config_name, type);
  }

  /* Set a value for a config.
   * There are 3 types: boolean, number and generic.
   * You can only use 1 per config.
   */
  setConfig(config_name, value){
    let column = getConfigColumn(value)
    let config_type = this.db.prepare("SELECT type FROM config WHERE config_name = ?").get(config_name)
    if (config_type == column){
      return this.db.prepare(`UPDATE config SET ${column} = ? WHERE config_name = ?`).run(value, config_name);
    }
    return false;
  }

  /* Get a config value by name. */
  getConfig(config_name){
    let column = this.db.prepare("SELECT type FROM config WHERE config_name = ?").get(config_name)
    return this.db.prepare(`SELECT ${column} WHERE config_name = ?`).get(config_name)
  }

  getFavorites() {
    return this.db.prepare("SELECT * FROM favorites;").all();
  }

  getHistory() {
    return this.db.prepare("SELECT * FROM history ORDER BY last_access DESC;").all();
  }

  deleteFavoriteById(id) {
    return this.db.prepare("DELETE FROM favorites WHERE id = ?").run(id);
  }

  deleteHistoryById(id) {
    return this.db.prepare("DELETE FROM history WHERE id = ?").run(id);
  }

  close() {
    console.log("Closing database.")
    this.db.close();
  }
}
