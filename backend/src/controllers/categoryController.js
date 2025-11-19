const pool = require("../config/db");

// Listar todas las categorías
const listarCategorias = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categorias ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear nueva categoría
const crearCategoria = async (req, res) => {
  try {
    const { nombre, color } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    if (!color || color.trim() === "") {
      return res.status(400).json({ error: "El color es obligatorio" });
    }

    const result = await pool.query(
      "INSERT INTO categorias (nombre, color) VALUES($1, $2) RETURNING *",
      [nombre, color]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarCategorias,
  crearCategoria,
};
