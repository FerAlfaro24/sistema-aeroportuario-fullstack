import { Router } from 'express';
import { obtenerTodos, obtenerPorId, crear, actualizar, eliminar } from '../controllers/aerolineas.controller.js';

const router = Router();

router.get('/aerolineas',      obtenerTodos);
router.get('/aerolineas/:id',  obtenerPorId);
router.post('/aerolineas',     crear);
router.put('/aerolineas/:id',  actualizar);
router.delete('/aerolineas/:id', eliminar);

export default router;
