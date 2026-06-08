// ================================================================
//  scripts/createDatabase.js
//  Uso: npm run createdb
// ================================================================

import db from '../src/db/database.js';

db.exec(`
    CREATE TABLE IF NOT EXISTS vuelos (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        numero_vuelo  TEXT    NOT NULL UNIQUE,
        aerolinea     TEXT    NOT NULL,
        origen        TEXT    NOT NULL,
        destino       TEXT    NOT NULL,
        fecha_salida  TEXT    NOT NULL,
        hora_salida   TEXT    NOT NULL,
        hora_llegada  TEXT    NOT NULL,
        capacidad     INTEGER NOT NULL,
        activo        INTEGER NOT NULL DEFAULT 1,
        created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
        updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
    );
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS aerolineas (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre       TEXT    NOT NULL,
        codigo_iata  TEXT    NOT NULL UNIQUE,
        pais         TEXT    NOT NULL,
        activo       INTEGER NOT NULL DEFAULT 1,
        created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
        updated_at   TEXT    NOT NULL DEFAULT (datetime('now'))
    );
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS pasajeros (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre       TEXT    NOT NULL,
        apellido     TEXT    NOT NULL,
        pasaporte    TEXT    NOT NULL UNIQUE,
        nacionalidad TEXT    NOT NULL,
        vuelo_id     INTEGER,
        created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
        updated_at   TEXT    NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (vuelo_id) REFERENCES vuelos(id)
    );
`);

console.log('Base de datos creada correctamente.');
console.log('Tablas listas: vuelos, aerolineas, pasajeros.');
