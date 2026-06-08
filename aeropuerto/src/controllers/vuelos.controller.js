// ================================================================
//  src/controllers/vuelos.controller.js  —  Lógica del CRUD
//  Cada función maneja una operación sobre la tabla "vuelos".
// ================================================================

import db from '../db/database.js';

// ── GET /api/vuelos ─────────────────────────────────────────────
// Devuelve la lista completa de vuelos registrados
export function obtenerTodos(req, res) {
    try {
        const vuelos = db.prepare('SELECT * FROM vuelos').all();

        res.json({
            total : vuelos.length,
            datos : vuelos
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los vuelos' });
    }
}

// ── GET /api/vuelos/:id ─────────────────────────────────────────
// Devuelve un vuelo específico según su ID
export function obtenerPorId(req, res) {
    try {
        const { id } = req.params;

        const vuelo = db.prepare('SELECT * FROM vuelos WHERE id = ?').get(id);

        // Si no existe, responder con 404
        if (!vuelo) {
            return res.status(404).json({ error: `No se encontró el vuelo con id ${id}` });
        }

        res.json(vuelo);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el vuelo' });
    }
}

// ── POST /api/vuelos ────────────────────────────────────────────
// Crea un nuevo vuelo con los datos enviados en el body
export function crear(req, res) {
    try {
        const {
            numero_vuelo,
            aerolinea,
            origen,
            destino,
            fecha_salida,
            hora_salida,
            hora_llegada,
            capacidad,
            activo = 1       // valor por defecto: activo
        } = req.body;

        // Validar que los campos obligatorios estén presentes
        if (!numero_vuelo || !aerolinea || !origen || !destino ||
            !fecha_salida  || !hora_salida || !hora_llegada || !capacidad) {
            return res.status(400).json({
                error    : 'Faltan campos obligatorios',
                requeridos: ['numero_vuelo', 'aerolinea', 'origen', 'destino',
                             'fecha_salida', 'hora_salida', 'hora_llegada', 'capacidad']
            });
        }

        // Insertar el nuevo vuelo en la base de datos
        const resultado = db.prepare(`
            INSERT INTO vuelos
                (numero_vuelo, aerolinea, origen, destino,
                 fecha_salida, hora_salida, hora_llegada, capacidad, activo)
            VALUES
                (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            numero_vuelo, aerolinea, origen, destino,
            fecha_salida, hora_salida, hora_llegada, capacidad, activo
        );

        // Recuperar el vuelo recién creado para devolverlo
        const nuevoVuelo = db.prepare('SELECT * FROM vuelos WHERE id = ?')
                             .get(resultado.lastInsertRowid);

        res.status(201).json({
            mensaje : 'Vuelo creado correctamente',
            datos   : nuevoVuelo
        });
    } catch (error) {
        // El número de vuelo es UNIQUE, manejar duplicados
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({
                error: `El número de vuelo ya existe en la base de datos`
            });
        }
        res.status(500).json({ error: 'Error al crear el vuelo' });
    }
}

// ── PUT /api/vuelos/:id ─────────────────────────────────────────
// Reemplaza TODOS los datos de un vuelo (actualización completa)
export function actualizar(req, res) {
    try {
        const { id } = req.params;

        // Verificar que el vuelo existe
        const existe = db.prepare('SELECT id FROM vuelos WHERE id = ?').get(id);
        if (!existe) {
            return res.status(404).json({ error: `No se encontró el vuelo con id ${id}` });
        }

        const {
            numero_vuelo,
            aerolinea,
            origen,
            destino,
            fecha_salida,
            hora_salida,
            hora_llegada,
            capacidad,
            activo
        } = req.body;

        // Todos los campos son obligatorios en PUT
        if (!numero_vuelo || !aerolinea || !origen || !destino ||
            !fecha_salida  || !hora_salida || !hora_llegada || !capacidad || activo === undefined) {
            return res.status(400).json({
                error    : 'PUT requiere todos los campos',
                requeridos: ['numero_vuelo', 'aerolinea', 'origen', 'destino',
                             'fecha_salida', 'hora_salida', 'hora_llegada', 'capacidad', 'activo']
            });
        }

        // Actualizar el registro y la fecha de modificación
        db.prepare(`
            UPDATE vuelos
            SET numero_vuelo = ?,
                aerolinea    = ?,
                origen       = ?,
                destino      = ?,
                fecha_salida = ?,
                hora_salida  = ?,
                hora_llegada = ?,
                capacidad    = ?,
                activo       = ?,
                updated_at   = datetime('now')
            WHERE id = ?
        `).run(
            numero_vuelo, aerolinea, origen, destino,
            fecha_salida, hora_salida, hora_llegada, capacidad, activo,
            id
        );

        // Devolver el vuelo actualizado
        const vueloActualizado = db.prepare('SELECT * FROM vuelos WHERE id = ?').get(id);

        res.json({
            mensaje : 'Vuelo actualizado correctamente',
            datos   : vueloActualizado
        });
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'El número de vuelo ya existe' });
        }
        res.status(500).json({ error: 'Error al actualizar el vuelo' });
    }
}

// ── PATCH /api/vuelos/:id ───────────────────────────────────────
// Actualiza SOLO los campos enviados en el body (actualización parcial)
export function actualizarParcial(req, res) {
    try {
        const { id } = req.params;

        // Verificar que el vuelo existe
        const vueloActual = db.prepare('SELECT * FROM vuelos WHERE id = ?').get(id);
        if (!vueloActual) {
            return res.status(404).json({ error: `No se encontró el vuelo con id ${id}` });
        }

        // Verificar que se envió al menos un campo
        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Debes enviar al menos un campo para actualizar' });
        }

        // Campos que se permiten actualizar
        const camposPermitidos = [
            'numero_vuelo', 'aerolinea', 'origen', 'destino',
            'fecha_salida', 'hora_salida', 'hora_llegada', 'capacidad', 'activo'
        ];

        // Construir la sentencia SET dinámicamente con solo los campos recibidos
        const camposActualizar = [];
        const valores          = [];

        for (const campo of camposPermitidos) {
            if (req.body[campo] !== undefined) {
                camposActualizar.push(`${campo} = ?`);
                valores.push(req.body[campo]);
            }
        }

        // Agregar la actualización de updated_at y el id al final
        camposActualizar.push("updated_at = datetime('now')");
        valores.push(id);

        db.prepare(`
            UPDATE vuelos
            SET ${camposActualizar.join(', ')}
            WHERE id = ?
        `).run(...valores);

        // Devolver el vuelo con los cambios aplicados
        const vueloActualizado = db.prepare('SELECT * FROM vuelos WHERE id = ?').get(id);

        res.json({
            mensaje : 'Vuelo actualizado parcialmente',
            datos   : vueloActualizado
        });
    } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'El número de vuelo ya existe' });
        }
        res.status(500).json({ error: 'Error al actualizar el vuelo' });
    }
}

// ── DELETE /api/vuelos/:id ──────────────────────────────────────
// Elimina un vuelo de la base de datos según su ID
export function eliminar(req, res) {
    try {
        const { id } = req.params;

        // Verificar que el vuelo existe antes de eliminar
        const vuelo = db.prepare('SELECT * FROM vuelos WHERE id = ?').get(id);
        if (!vuelo) {
            return res.status(404).json({ error: `No se encontró el vuelo con id ${id}` });
        }

        // Eliminar el registro
        db.prepare('DELETE FROM vuelos WHERE id = ?').run(id);

        res.json({
            mensaje : 'Vuelo eliminado correctamente',
            datos   : vuelo   // devolver el registro eliminado como confirmación
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el vuelo' });
    }
}
