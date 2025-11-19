const pool = require('../config/db');

// ---------------------------
// LISTAR TAREAS
// ---------------------------
const listarTareas = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                t.id, 
                t.titulo, 
                t.descripcion, 
                t.completada,
                t.categoria_id, 
                c.nombre AS categoria
            FROM tareas t
            LEFT JOIN categorias c ON t.categoria_id = c.id
            ORDER BY t.id ASC
        `);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ---------------------------
// CREAR TAREA
// ---------------------------
const crearTarea = async (req, res) => {
    try {
        const { titulo, descripcion, categoria_id } = req.body;

        const result = await pool.query(
            `INSERT INTO tareas (titulo, descripcion, categoria_id, completada)
             VALUES ($1, $2, $3, false)
             RETURNING *`,
            [titulo, descripcion, categoria_id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ---------------------------
// ACTUALIZAR TAREA
// ---------------------------
const actualizarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, descripcion, categoria_id, completada } = req.body;

        const result = await pool.query(
            `UPDATE tareas 
             SET titulo=$1, descripcion=$2, categoria_id=$3, completada=$4
             WHERE id=$5
             RETURNING *`,
            [titulo, descripcion, categoria_id, completada, id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ---------------------------
// ELIMINAR TAREA
// ---------------------------
const eliminarTarea = async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query('DELETE FROM tareas WHERE id=$1', [id]);

        res.json({ mensaje: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    listarTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};
