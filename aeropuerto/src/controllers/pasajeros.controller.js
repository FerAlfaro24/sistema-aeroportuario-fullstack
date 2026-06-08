// ================================================================
//  src/controllers/pasajeros.controller.js
// ================================================================

import db from '../db/database.js';

// GET /api/pasajeros
export function obtenerTodos(req, res) {
    try {
        const pasajeros = db.prepare(`
            SELECT p.*, v.numero_vuelo, v.destino AS vuelo_destino
            FROM pasajeros p
            LEFT JOIN vuelos v ON p.vuelo_id = v.id
            ORDER BY p.id
        `).all();
        res.json({ total: pasajeros.length, datos: pasajeros });
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los pasajeros' });
    }
}

// GET /api/pasajeros/:id
export function obtenerPorId(req, res) {
    try {
        const { id } = req.params;
        const pasajero = db.prepare(`
            SELECT p.*, v.numero_vuelo, v.destino AS vuelo_destino
            FROM pasajeros p
            LEFT JOIN vuelos v ON p.vuelo_id = v.id
            WHERE p.id = ?
        `).get(id);
        if (!pasajero) {
            return res.status(404).json({ error: `No se encontró el pasajero con id ${id}` });
        }
        res.json(pasajero);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el pasajero' });
    }
}

// POST /api/pasajeros
export function crear(req, res) {
    try {
        const { nombre, apellido, pasaporte, nacionalidad, vuelo_id = null } = req.body;
        if (!nombre || !apellido || !pasaporte || !nacionalidad) {
            return res.status(400).json({
                error: 'Faltan campos obligatorios',
                requeridos: ['nombre', 'apellido', 'pasaporte', 'nacionalidad']
            });
        }
        const resultado = db.prepare(`
            INSERT INTO pasajeros (nombre, apellido, pasaporte, nacionalidad, vuelo_id)
            VALUES (?, ?, ?, ?, ?)
        `).run(nombre, apellido, pasaporte, nacionalidad, vuelo_id);

        const nuevo = db.prepare('SELECT * FROM pasajeros WHERE id = ?')
                        .get(resultado.lastInsertRowid);
        res.status(201).json({ mensaje: 'Pasajero creado correctamente', datos: nuevo });
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'El número de pasaporte ya existe' });
        }
        res.status(500).json({ error: 'Error al crear el pasajero' });
    }
}

// PUT /api/pasajeros/:id
export function actualizar(req, res) {
    try {
        const { id } = req.params;
        const existe = db.prepare('SELECT id FROM pasajeros WHERE id = ?').get(id);
        if (!existe) {
            return res.status(404).json({ error: `No se encontró el pasajero con id ${id}` });
        }
        const { nombre, apellido, pasaporte, nacionalidad, vuelo_id = null } = req.body;
        if (!nombre || !apellido || !pasaporte || !nacionalidad) {
            return res.status(400).json({ error: 'Faltan campos: nombre, apellido, pasaporte, nacionalidad' });
        }
        db.prepare(`
            UPDATE pasajeros
            SET nombre=?, apellido=?, pasaporte=?, nacionalidad=?, vuelo_id=?, updated_at=datetime('now')
            WHERE id=?
        `).run(nombre, apellido, pasaporte, nacionalidad, vuelo_id, id);

        const actualizado = db.prepare('SELECT * FROM pasajeros WHERE id = ?').get(id);
        res.json({ mensaje: 'Pasajero actualizado correctamente', datos: actualizado });
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'El número de pasaporte ya existe' });
        }
        res.status(500).json({ error: 'Error al actualizar el pasajero' });
    }
}

// DELETE /api/pasajeros/:id
export function eliminar(req, res) {
    try {
        const { id } = req.params;
        const pasajero = db.prepare('SELECT * FROM pasajeros WHERE id = ?').get(id);
        if (!pasajero) {
            return res.status(404).json({ error: `No se encontró el pasajero con id ${id}` });
        }
        db.prepare('DELETE FROM pasajeros WHERE id = ?').run(id);
        res.json({ mensaje: 'Pasajero eliminado correctamente', datos: pasajero });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el pasajero' });
    }
}
