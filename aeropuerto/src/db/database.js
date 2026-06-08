// ================================================================
//  src/db/database.js  —  Módulo de conexión a la base de datos
//  Usa el módulo SQLite nativo de Node.js (v22+), sin dependencias.
// ================================================================

import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const DB_PATH    = path.join(__dirname, 'aeropuerto.db');

const rawDb = new DatabaseSync(DB_PATH);

// Wrapper compatible con la API de better-sqlite3
const db = {
    exec(sql) {
        return rawDb.exec(sql);
    },

    prepare(sql) {
        return rawDb.prepare(sql);
    },

    transaction(fn) {
        return (...args) => {
            rawDb.exec('BEGIN');
            try {
                const result = fn(...args);
                rawDb.exec('COMMIT');
                return result;
            } catch (err) {
                rawDb.exec('ROLLBACK');
                throw err;
            }
        };
    },

    pragma(sql) {
        try { rawDb.exec(`PRAGMA ${sql}`); } catch (_) {}
    }
};

export default db;
