
/*
const {Pool}= require('pg');
require('dotenv').config();

const pool =new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT

});

pool.connect()
   .then(()=>console.log("Conectado a PostgresSQL"))
   .catch((err)=> console.log('Error al conectar con la base de datos', err));

module.exports= pool;

const connectWithRetry = async () => {
  let connected = false;
  while (!connected) {
    try {
      await pool.connect();
      console.log("Conectado a PostgreSQL");
      connected = true;
    } catch (err) {
      console.log("Error al conectar con la base de datos, reintentando en 5s...", err.message);
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
};

connectWithRetry();

module.exports = pool;
*/

const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Función para reintentar conexión hasta que la base de datos esté lista
const connectWithRetry = async () => {
  let connected = false;
  while (!connected) {
    try {
      await pool.connect();
      console.log("✅ Conectado a PostgreSQL");
      connected = true;
    } catch (err) {
      console.log("⚠️ Error al conectar con la base de datos, reintentando en 5s...", err.message);
      // Esperar 5 segundos antes de volver a intentar
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
};

// Inicia la reconexión automática
connectWithRetry();

module.exports = pool;
