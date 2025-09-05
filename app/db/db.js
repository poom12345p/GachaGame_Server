const Database = require("better-sqlite3");

const db = new Database('./app/db/db.db', { fileMustExist: true });

module.exports = db;