import Servicio from "../models/servicio.js";

export const agregarAlCarrito = async (req, res) => {
  try {
    const { servicio, cantidad } = req.body;
    const userId = req.user.id
    //verificamos si el servicio existe
    const servicioBuscado = await Servicio.findById(servicio)
    if(!servicioBuscado){
      res.status(400).json({mensaje: "El servicio soliitado no exite"})
    }
    //buscar o crear carrito
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ mensaje: "Ocurrio un error al agregar un servicio al carrito" });
  }
};
