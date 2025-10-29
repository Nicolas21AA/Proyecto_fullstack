const express = require('express');
require('dotenv').config();
const pool = require('./src/config/db')

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

//Ruta raiz

app.get("/", (req, res)=>{
    res.send("Servidor Node.js + Express + PostgresSQL");
})


// Importar y usar rutas de usuarios

//1. Importar el enrutador de usuarios
const rutas = require ('./src/routes/index');
//2. Usar el enrutador de usuario con el prefijo /api/user
app.use("/api", rutas);
//3. app listen en el puerto definido
app.listen(PORT, ()=> console.log(`El servidor escuchando en el puerto ${PORT}`));