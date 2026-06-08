# Sistema de Aeropuerto — Full Stack

## Información del Proyecto

| Campo        | Detalle                                  |
|--------------|------------------------------------------|
| **Materia**  | Desarrollo de Aplicaciones con JS        |
| **Escuela**  | Universidad Autónoma del Carmen (UNACAR) |
| **Profesor** | Jesus Alejandro Flores Hernandez         |
| **Fecha**    | 07-06-2026                               |

## Integrantes del Equipo

| Nombre completo                        | Matrícula | Rol                         |
|----------------------------------------|-----------|-----------------------------|
| Fernando Alfaro Montalvo               | 221204    | Frontend / Backend          |
| Isaías Emmanuel Poot Orlaineta         | 180325    | Frontend / Backend          |
| Gustavo Adolfo Morales Esparza         | 220292    | Frontend / Backend          |

---

## Descripción

Aplicación web full stack para la gestión de un aeropuerto. Cuenta con:

- **Backend**: API REST con Node.js (v22+), Express y SQLite nativo (`node:sqlite`)
- **Frontend**: Interfaz React con estilos W3.CSS
- **3 entidades**: Vuelos, Aerolíneas y Pasajeros, cada una con CRUD completo

---

## Requisitos previos

- **Node.js v22 o superior** — requerido para el módulo SQLite nativo integrado de Node.js
- **npm** — incluido con Node.js

Verifica tu versión antes de continuar:

```bash
node -v
```

---

## Descarga del proyecto

Clona el repositorio o descárgalo como ZIP:

```bash
git clone <URL-del-repositorio>
cd Proyecto-Fresco
```

Si lo descargaste como ZIP, descomprime la carpeta y entra a ella.

---

## Instalación y ejecución

### 1. Backend

Abre una terminal y ejecuta los siguientes comandos:

```bash
cd aeropuerto

# Instalar dependencias (Express y CORS)
npm install

# Crear la base de datos y todas las tablas
npm run createdb

# Poblar con datos de prueba
npm run seed

# Iniciar el servidor
npm run dev
```

El servidor queda corriendo en: **`http://localhost:3000`**

> Deja esta terminal abierta mientras usas la aplicación.

---

### 2. Frontend

Abre **otra terminal** (sin cerrar la del backend):

```bash
cd aeropuerto-frontend

# Instalar dependencias
npm install

# Iniciar la app
npm run dev
```

La aplicación estará disponible en: **`http://localhost:5173`**

---

## Estructura del proyecto

```
Proyecto-Fresco/
├── README.md
├── aeropuerto/               ← Backend (API REST)
│   ├── index.js
│   ├── package.json
│   ├── scripts/
│   │   ├── createDatabase.js
│   │   └── seed.js
│   └── src/
│       ├── db/
│       │   └── database.js
│       ├── controllers/
│       │   ├── vuelos.controller.js
│       │   ├── aerolineas.controller.js
│       │   └── pasajeros.controller.js
│       └── routes/
│           ├── vuelos.routes.js
│           ├── aerolineas.routes.js
│           └── pasajeros.routes.js
│
└── aeropuerto-frontend/      ← Frontend (React + Vite)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        └── components/
            ├── Vuelos.jsx
            ├── Aerolineas.jsx
            └── Pasajeros.jsx
```

---

## Entidades y endpoints

### Vuelos — `http://localhost:3000/api/vuelos`

| Método | Ruta               | Descripción  |
|--------|--------------------|--------------|
| GET    | `/api/vuelos`      | Listar todos |
| GET    | `/api/vuelos/:id`  | Obtener uno  |
| POST   | `/api/vuelos`      | Crear        |
| PUT    | `/api/vuelos/:id`  | Actualizar   |
| DELETE | `/api/vuelos/:id`  | Eliminar     |

### Aerolíneas — `http://localhost:3000/api/aerolineas`

| Método | Ruta                   | Descripción  |
|--------|------------------------|--------------|
| GET    | `/api/aerolineas`      | Listar todas |
| GET    | `/api/aerolineas/:id`  | Obtener una  |
| POST   | `/api/aerolineas`      | Crear        |
| PUT    | `/api/aerolineas/:id`  | Actualizar   |
| DELETE | `/api/aerolineas/:id`  | Eliminar     |

### Pasajeros — `http://localhost:3000/api/pasajeros`

| Método | Ruta                  | Descripción  |
|--------|-----------------------|--------------|
| GET    | `/api/pasajeros`      | Listar todos |
| GET    | `/api/pasajeros/:id`  | Obtener uno  |
| POST   | `/api/pasajeros`      | Crear        |
| PUT    | `/api/pasajeros/:id`  | Actualizar   |
| DELETE | `/api/pasajeros/:id`  | Eliminar     |

---

## Tecnologías

| Tecnología           | Uso                                       |
|----------------------|-------------------------------------------|
| Node.js v22+         | Entorno de ejecución del backend          |
| Express v4           | Framework para la API REST                |
| node:sqlite (nativo) | Base de datos SQLite sin dependencias     |
| React v18            | Librería de interfaz de usuario           |
| Vite v5              | Bundler y servidor de desarr