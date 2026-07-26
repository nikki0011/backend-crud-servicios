import { Router } from "express";
import { borrarServicioPorID, crearServicio, editarServicioPorID, listarServicios, obtenerServiciosPorID, prueba } from "../controllers/servicios.controllers.js"
import {validacionIDServicio, validacionServicio, validacionServicioPatch} from "../middlewares/validacionServicio.js";

const router = Router()
// http://localhost:3000/api/servicios/
//get -obtener informacion
//post - crear algo
//pat o path - modificar algo
//delete - borrar algo

// router.route('/test').get(prueba)
router.route('/').post( validacionServicio,crearServicio).get(listarServicios)
router.route('/:id').get( validacionIDServicio,obtenerServiciosPorID).delete( validacionIDServicio,borrarServicioPorID).put([validacionIDServicio,validacionServicio],editarServicioPorID).patch(validacionServicioPatch,editarServicioPorID)


export default router;