const express = require('express');
const cors = require('cors');   // <--- Importar CORS
require('dotenv').config();
const pool = require('./src/config/db');

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());                // <--- Habilitar CORS para todas las rutas
app.use(express.json());        // <--- Habilitar JSON en el body de las peticiones

// Ruta raiz
app.get("/", (req, res) => {
    res.send("Servidor Node.js + Express + PostgreSQL");
});

// Importar y usar rutas de la API
const rutas = require('./src/routes/index');
app.use("/api", rutas);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
