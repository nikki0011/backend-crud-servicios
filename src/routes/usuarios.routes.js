import { Router } from "express";
import {
  confirmarCodigoVerificacion,
  crearUsuario,
  listarUsuarios,
  login,
  registrarUsuario,
  solicitarNuevoCodigo,
} from "../controllers/usuarios.controllers.js";
import { autenticador } from "../middlewares/authMiddlewares.js";

const router = Router();

router.route("/").post(crearUsuario).get(listarUsuarios);
router.route("/registro").post(registrarUsuario);
router.route("/verificar-cuenta").post(confirmarCodigoVerificacion);
router.route("/reenviar-codigo").post(solicitarNuevoCodigo);
router.route("/login").post(login);
router.route("/perfil").get(autenticador,(req, res) => {
  res.status(200).json({ mensaje: "Bienvenido a tu perfil" });
});

export default router;
