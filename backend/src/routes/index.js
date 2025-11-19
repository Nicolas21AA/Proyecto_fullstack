// routes/index.js
const express = require("express");
const router = express.Router();

const { listarTareas, crearTarea, actualizarTarea, eliminarTarea } = require("../controllers/taskcontroller");
const { listarCategorias, crearCategoria } = require("../controllers/categoryController");
const { login, register } = require("../controllers/authController"); // authController incluye register
const { listarUsuarios } = require("../controllers/usuariosController");

// --- Tareas ---
router.get("/tasks", listarTareas);
router.post("/tasks", crearTarea);
router.put("/task/:id", actualizarTarea);
router.delete("/task/:id", eliminarTarea);

// --- Categorías ---
router.get("/categorias", listarCategorias);
router.post("/categorias", crearCategoria);

// --- Usuarios ---
router.get("/usuarios", listarUsuarios); // Listar usuarios (sin password)

// --- Auth/Login/Register ---
router.post("/auth/register", register); // Registrar usuario
router.post("/auth/login", login);       // Login usuario

module.exports = router;
