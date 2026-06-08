// ================================================================
//  index.js  —  Punto de entrada de la aplicación
//  Materia  : Desarrollo de Aplicaciones con JS
//  Escuela  : Universidad Autónoma del Carmen (UNACAR)
//  Profesor : Jesus Alejandro Flores Hernandez
//  Equipo   : Fernando Alfaro Montalvo / Isaías Emmanuel Poot Orlaineta
// ================================================================

import express from 'express';
import cors    from 'cors';

import vuelosRoutes     from './src/routes/vuelos.routes.js';
import aerolineasRoutes from './src/routes/aerolineas.routes.js';
import pasajerosRoutes  from './src/routes/pasajeros.routes.js';

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api', vuelosRoutes);
app.use('/api', aerolineasRoutes);
app.use('/api', pasajerosRoutes);

app.get('/', (req, res) => {
    res.json({
        mensaje  : 'Bienvenido a la API del Aeropuerto',
        version  : '2.0.0',
        endpoints: {
            vuelos    : 'http://localhost:3000/api/vuelos',
            aerolineas: 'http://localhost:3000/api/aerolineas',
            pasajeros : 'http://localhost:3000/api/pasajeros'
        }
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
