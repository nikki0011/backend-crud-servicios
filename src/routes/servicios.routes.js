import { Router } from "express";
import { borrarServicioPorID, crearServicio, editarServicioPorID, listarServicios, obtenerServiciosPorID } from "../controllers/servicios.controllers.js"
import {validacionIDServicio, validacionServicio, validacionServicioPatch} from "../middlewares/validacionServicio.js";
import { autenticador, esAdmin } from "../middlewares/authMiddlewares.js";

const router = Router()
// http://localhost:3000/api/servicios/
//get -obtener informacion
//post - crear algo
//pat o path - modificar algo
//delete - borrar algo


router.route('/').post([autenticador, esAdmin, validacionServicio],crearServicio).get(listarServicios)
router.route('/:id').get( validacionIDServicio,obtenerServiciosPorID).delete([autenticador, esAdmin,validacionIDServicio],borrarServicioPorID).put([autenticador, esAdmin,validacionIDServicio,validacionServicio],editarServicioPorID).patch([autenticador, esAdmin,validacionServicioPatch],editarServicioPorID)


export default router;