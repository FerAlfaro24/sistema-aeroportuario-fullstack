// ================================================================
//  scripts/seed.js
//  Uso: npm run seed
//  AVISO: elimina todos los registros existentes antes de insertar.
// ================================================================

import db from '../src/db/database.js';

// ── 1. Crear tablas si no existen ────────────────────────────────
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

// ── 2. Limpiar datos existentes ──────────────────────────────────
db.exec('DELETE FROM pasajeros;');
db.exec('DELETE FROM aerolineas;');
db.exec('DELETE FROM vuelos;');
db.exec("DELETE FROM sqlite_sequence WHERE name IN ('vuelos','aerolineas','pasajeros');");
console.log('Tablas limpiadas.');

// ── 3. Aerolineas ────────────────────────────────────────────────
const aerolineas = [
    { nombre: 'Aeromexico',        codigo_iata: 'AM', pais: 'Mexico',         activo: 1 },
    { nombre: 'VivaAerobus',       codigo_iata: 'VB', pais: 'Mexico',         activo: 1 },
    { nombre: 'Volaris',           codigo_iata: 'Y4', pais: 'Mexico',         activo: 1 },
    { nombre: 'American Airlines', codigo_iata: 'AA', pais: 'Estados Unidos', activo: 1 },
    { nombre: 'Interjet',          codigo_iata: '4O', pais: 'Mexico',         activo: 0 },
];
const insAerolinea = db.prepare(
    'INSERT INTO aerolineas (nombre, codigo_iata, pais, activo) VALUES (@nombre, @codigo_iata, @pais, @activo)'
);
db.transaction((d) => { for (const a of d) insAerolinea.run(a); })(aerolineas);
console.log('Aerolineas insertadas:', aerolineas.length);

// ── 4. Vuelos ────────────────────────────────────────────────────
const vuelos = [
    { numero_vuelo: 'AM101', aerolinea: 'Aeromexico',  origen: 'Ciudad de Mexico', destino: 'Cancun',           fecha_salida: '2026-06-10', hora_salida: '08:00', hora_llegada: '10:15', capacidad: 180, activo: 1 },
    { numero_vuelo: 'VB205', aerolinea: 'VivaAerobus', origen: 'Monterrey',        destino: 'Guadalajara',      fecha_salida: '2026-06-10', hora_salida: '09:30', hora_llegada: '11:00', capacidad: 150, activo: 1 },
    { numero_vuelo: 'Y4310', aerolinea: 'Volaris',     origen: 'Guadalajara',      destino: 'Tijuana',          fecha_salida: '2026-06-11', hora_salida: '07:00', hora_llegada: '09:20', capacidad: 174, activo: 1 },
    { numero_vuelo: 'AM450', aerolinea: 'Aeromexico',  origen: 'Ciudad de Mexico', destino: 'Los Angeles',      fecha_salida: '2026-06-11', hora_salida: '13:00', hora_llegada: '16:30', capacidad: 220, activo: 1 },
    { numero_vuelo: 'VB512', aerolinea: 'VivaAerobus', origen: 'Cancun',           destino: 'Ciudad de Mexico', fecha_salida: '2026-06-12', hora_salida: '06:45', hora_llegada: '09:00', capacidad: 150, activo: 0 },
    { numero_vuelo: 'Y4620', aerolinea: 'Volaris',     origen: 'Villahermosa',     destino: 'Ciudad de Mexico', fecha_salida: '2026-06-12', hora_salida: '10:15', hora_llegada: '11:45', capacidad: 140, activo: 1 },
    { numero_vuelo: 'AM789', aerolinea: 'Aeromexico',  origen: 'Ciudad de Mexico', destino: 'Miami',            fecha_salida: '2026-06-13', hora_salida: '15:00', hora_llegada: '19:45', capacidad: 250, activo: 1 },
    { numero_vuelo: 'VB830', aerolinea: 'VivaAerobus', origen: 'Monterrey',        destino: 'Cancun',           fecha_salida: '2026-06-13', hora_salida: '11:00', hora_llegada: '13:30', capacidad: 150, activo: 1 },
    { numero_vuelo: 'Y4901', aerolinea: 'Volaris',     origen: 'Guadalajara',      destino: 'Ciudad de Mexico', fecha_salida: '2026-06-14', hora_salida: '08:30', hora_llegada: '09:50', capacidad: 174, activo: 0 },
    { numero_vuelo: 'AM999', aerolinea: 'Aeromexico',  origen: 'Ciudad de Mexico', destino: 'Nueva York',       fecha_salida: '2026-06-15', hora_salida: '23:00', hora_llegada: '07:30', capacidad: 280, activo: 1 },
];
const insVuelo = db.prepare(
    'INSERT INTO vuelos (numero_vuelo, aerolinea, origen, destino, fecha_salida, hora_salida, hora_llegada, capacidad, activo) VALUES (@numero_vuelo, @aerolinea, @origen, @destino, @fecha_salida, @hora_salida, @hora_llegada, @capacidad, @activo)'
);
db.transaction((d) => { for (const v of d) insVuelo.run(v); })(vuelos);
console.log('Vuelos insertados:', vuelos.length);

// ── 5. Pasajeros ─────────────────────────────────────────────────
const pasajeros = [
    { nombre: 'Carlos', apellido: 'Ramirez',   pasaporte: 'MX001234', nacionalidad: 'Mexicana',       vuelo_id: 1 },
    { nombre: 'Maria',  apellido: 'Gonzalez',  pasaporte: 'MX005678', nacionalidad: 'Mexicana',       vuelo_id: 1 },
    { nombre: 'John',   apellido: 'Smith',     pasaporte: 'US112233', nacionalidad: 'Estadounidense', vuelo_id: 4 },
    { nombre: 'Ana',    apellido: 'Lopez',     pasaporte: 'MX009900', nacionalidad: 'Mexicana',       vuelo_id: 2 },
    { nombre: 'Pierre', apellido: 'Dupont',    pasaporte: 'FR445566', nacionalidad: 'Francesa',       vuelo_id: 7 },
    { nombre: 'Sofia',  apellido: 'Hernandez', pasaporte: 'MX007788', nacionalidad: 'Mexicana',       vuelo_id: 3 },
    { nombre: 'Luca',   apellido: 'Rossi',     pasaporte: 'IT998877', nacionalidad: 'Italiana',       vuelo_id: null },
    { nombre: 'Elena',  apellido: 'Martinez',  pasaporte: 'MX003344', nacionalidad: 'Mexicana',       vuelo_id: 6 },
];
const insPasajero = db.prepare(
    'INSERT INTO pasajeros (nombre, apellido, pasaporte, nacionalidad, vuelo_id) VALUES (@nombre, @apellido, @pasaporte, @nacionalidad, @vuelo_id)'
);
db.transaction((d) => { for (const p of d) insPasajero.run(p); })(pasajeros);
console.log('Pasajeros insertados:', pasajeros.length);
console.log('Seed completado exitosamente.');
