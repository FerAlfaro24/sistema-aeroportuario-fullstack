import { Router } from 'express';
import { obtenerTodos, obtenerPorId, crear, actualizar, eliminar } from '../controllers/pasajeros.controller.js';

const router = Router();

router.get('/pasajeros',       obtenerTodos);
router.get('/pasajeros/:id',   obtenerPorId);
router.post('/pasajeros',      crear);
router.put('/pasajeros/:id',   actualizar);
router.delete('/pasajeros/:id', eliminar);

export default router;
