import { Router } from "express";
import { crearUsuario } from "../controllers/usuarios.controllers.js";

const router = Router()
// http://localhost:3000/api/usuarios/

router.route('/').post(crearUsuario)

export default router