// controllers/authController.js
const pool = require("../config/db");
const bcrypt = require("bcryptjs");

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query("SELECT * FROM usuarios WHERE email=$1", [email]);

    if (result.rows.length === 0) {
      return res.json({ success: false, message: "Correo no registrado" });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) return res.json({ success: false, message: "Contraseña incorrecta" });

    res.json({ success: true, message: "Login exitoso", userId: user.id, nombre: user.nombre });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// REGISTER
const register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING id",
      [nombre, email, hashedPassword]
    );

    res.json({ success: true, message: "Usuario creado", userId: result.rows[0].id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { login, register };
