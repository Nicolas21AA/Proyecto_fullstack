const express = require (express);
const router = express.Router();
const {listarTareas, crearTarea, actualizarTarea, eliminarTarea}= require('../controllers/taskcontroller')

//Definir rutas para las tareas

//Rutas para el GET
router.get('/tasks', listarTareas);
//Ruta para el POST
router.post('/tasks', crearTarea);

router.put('/task/:id', actualizarTarea);

router.delete('/task/:id', eliminarTarea);

module.exports= router;