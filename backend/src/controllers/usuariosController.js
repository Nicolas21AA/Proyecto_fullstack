// controllers/usuariosController.js
const pool = require("../config/db");

const listarUsuarios = async (req, res) => {
  try {
    const result = await pool.query("SELECT id, nombre, email FROM usuarios ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { listarUsuarios };
