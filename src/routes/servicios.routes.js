import { Router } from "express";
import { borrarServicioPorID, crearServicio, editarServicioPorID, listarServicios, obtenerServiciosPorID, prueba } from "../controllers/servicios.controllers.js"

const router = Router()
// http://localhost:3000/api/servicios/
//get -obtener informacion
//post - crear algo
//pat o path - modificar algo
//delete - borrar algo

router.route('/test').get(prueba)
router.route('/').post(crearServicio).get(listarServicios)
router.route('/:id').get(obtenerServiciosPorID).delete(borrarServicioPorID).put(editarServicioPorID).patch(editarServicioPorID)


export default router;