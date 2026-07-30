import { Router } from "express"
import { borrarCategoriaPorID, crearCategoria, editarCategoriaPorID, listarCategorias, obtenerCategoriasPorID } from "../controllers/categorias.controllers.js";

const router = Router();


router.route("/").post(crearCategoria).get(listarCategorias)
router.route("/:id").get(obtenerCategoriasPorID).delete(borrarCategoriaPorID).put(editarCategoriaPorID).patch(editarCategoriaPorID)

export default router