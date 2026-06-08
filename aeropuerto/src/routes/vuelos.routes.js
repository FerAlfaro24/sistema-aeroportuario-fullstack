// ================================================================
//  src/routes/vuelos.routes.js  —  Definición de rutas
//  Conecta cada URL con su función del controlador.
// ================================================================

import { Router } from 'express';

import {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    actualizarParcial,
    eliminar
} from '../controllers/vuelos.controller.js';

const router = Router();

// ── Rutas CRUD ──────────────────────────────────────────────────
router.get   ('/vuelos',     obtenerTodos);      // GET    /api/vuelos
router.get   ('/vuelos/:id', obtenerPorId);      // GET    /api/vuelos/:id
router.post  ('/vuelos',     crear);             // POST   /api/vuelos
router.put   ('/vuelos/:id', actualizar);        // PUT    /api/vuelos/:id
router.patch ('/vuelos/:id', actualizarParcial); // PATCH  /api/vuelos/:id
router.delete('/vuelos/:id', eliminar);          // DELETE /api/vuelos/:id

export default router;
