//
const pool= require('../config/db');

//Listar tareas 
const listarTareas = async(req,res)=>{
    try{
        const result = await pool.require('SELECT * FROM tareas ORDER BY id ASC');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({error: error.message});
    }
}

//Crear tareas ->post
const crearTarea = async (req,res)=>{
    try {
        const{titulo, descripcion}= req.body;
        const result = await pool.query(
            'INSERT INTO tareas (titulo,descripcion)VALUES($1$2) RETURNING *'
            [titulo,descripcion]
        );
        res.json(result.rows[0])
        }catch (error) {
        res.status(500).json({error: error.message});
    }
}


//PUT -> Actualizar tarea

const actualizarTarea = async (req,res) =>{
    try{
        const {id}= req.params;
        const {titulo, descripcion, estado}= req.body;
        const resultados = await pool.query(
            'UPDATE tareas SET titulos=$1, descripcion=$2, estado=$3 WHERE id=$4 RETURNING *',
            [titulo, descripcion, estado, id]
        );
        res.json(result.rows[0]);


    }catch(error){
        res.status(500).json({error: error.message});
    }
}


// DELETE -> Eliminar taarea

const eliminarTarea = async (req,res) =>{
    try{
        const {id}= req.params;
        await pool.query('DELETE FROM tareas WHERE id=$1', [id]);
        res.json({mensaje: 'Tarea Eliminada'});
    }catch(error){
        res.status(500).json({error: error.message});
    }
}



// TODO -> actualizar tareas 


// exportar controlador de tareas
module.exports={
    listarTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
}


// docker compose iup --buid -d
// docker compose up