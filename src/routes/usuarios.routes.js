import { Router } from "express";
// import { borrarUsuarioPorID, crearUsuario, editarUsuarioPorID, listarUsuarios, obtenerUsuariosPorID, registrarUsuario } from "../controllers/usuarios.controllers.js";
// ? import { validacionIDUsuario, validacionUsuario, validacionUsuarioPatch } from "../middlewares/validacionUsuario.js";
// ?import { validacionIDServicio } from "../middlewares/validacionServicio.js";
import { confirmarCodigoVerificacion, crearUsuario, listarUsuarios, registrarUsuario, solicitarNuevoCodigo } from "../controllers/usuarios.controllers.js";

const router = Router()
// http://localhost:3000/api/usuarios/

// router.route('/').post(validacionUsuario,crearUsuario).get(listarUsuarios)
// router.route('/:id').get( validacionIDUsuario,obtenerUsuariosPorID).delete(validacionIDUsuario, borrarUsuarioPorID).put([validacionIDUsuario,validacionUsuario],editarUsuarioPorID).patch(validacionUsuarioPatch,editarUsuarioPorID)
router.route('/').post(crearUsuario).get(listarUsuarios)
router.route('/registro').post(registrarUsuario)
router.route('/verificar-cuenta').post(confirmarCodigoVerificacion)
router.route('/reenviar-codigo').post(solicitarNuevoCodigo)

export default router