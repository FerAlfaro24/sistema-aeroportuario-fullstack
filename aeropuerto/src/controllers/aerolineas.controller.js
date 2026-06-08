// ================================================================
//  src/controllers/aerolineas.controller.js
// ================================================================

import db from '../db/database.js';

// GET /api/aerolineas
export function obtenerTodos(req, res) {
    try {
        const aerolineas = db.prepare('SELECT * FROM aerolineas ORDER BY id').all();
        res.json({ total: aerolineas.length, datos: aerolineas });
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las aerolíneas' });
    }
}

// GET /api/aerolineas/:id
export function obtenerPorId(req, res) {
    try {
        const { id } = req.params;
        const aerolinea = db.prepare('SELECT * FROM aerolineas WHERE id = ?').get(id);
        if (!aerolinea) {
            return res.status(404).json({ error: `No se encontró la aerolínea con id ${id}` });
        }
        res.json(aerolinea);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener la aerolínea' });
    }
}

// POST /api/aerolineas
export function crear(req, res) {
    try {
        const { nombre, codigo_iata, pais, activo = 1 } = req.body;
        if (!nombre || !codigo_iata || !pais) {
            return res.status(400).json({
                error: 'Faltan campos obligatorios',
                requeridos: ['nombre', 'codigo_iata', 'pais']
            });
        }
        const resultado = db.prepare(`
            INSERT INTO aerolineas (nombre, codigo_iata, pais, activo)
            VALUES (?, ?, ?, ?)
        `).run(nombre, codigo_iata.toUpperCase(), pais, activo);

        const nueva = db.prepare('SELECT * FROM aerolineas WHERE id = ?')
                        .get(resultado.lastInsertRowid);
        res.status(201).json({ mensaje: 'Aerolínea creada correctamente', datos: nueva });
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'El código IATA ya existe' });
        }
        res.status(500).json({ error: 'Error al crear la aerolínea' });
    }
}

// PUT /api/aerolineas/:id
export function actualizar(req, res) {
    try {
        const { id } = req.params;
        const existe = db.prepare('SELECT id FROM aerolineas WHERE id = ?').get(id);
        if (!existe) {
            return res.status(404).json({ error: `No se encontró la aerolínea con id ${id}` });
        }
        const { nombre, codigo_iata, pais, activo } = req.body;
        if (!nombre || !codigo_iata || !pais || activo === undefined) {
            return res.status(400).json({ error: 'PUT requiere todos los campos: nombre, codigo_iata, pais, activo' });
        }
        db.prepare(`
            UPDATE aerolineas
            SET nombre=?, codigo_iata=?, pais=?, activo=?, updated_at=datetime('now')
            WHERE id=?
        `).run(nombre, codigo_iata.toUpperCase(), pais, activo, id);

        const actualizada = db.prepare('SELECT * FROM aerolineas WHERE id = ?').get(id);
        res.json({ mensaje: 'Aerolínea actualizada correctamente', datos: actualizada });
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'El código IATA ya existe' });
        }
        res.status(500).json({ error: 'Error al actualizar la aerolínea' });
    }
}

// DELETE /api/aerolineas/:id
export function eliminar(req, res) {
    try {
        const { id } = req.params;
        const aerolinea = db.prepare('SELECT * FROM aerolineas WHERE id = ?').get(id);
        if (!aerolinea) {
            return res.status(404).json({ error: `No se encontró la aerolínea con id ${id}` });
        }
        db.prepare('DELETE FROM aerolineas WHERE id = ?').run(id);
        res.json({ mensaje: 'Aerolínea eliminada correctamente', datos: aerolinea });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la aerolínea' });
    }
}
