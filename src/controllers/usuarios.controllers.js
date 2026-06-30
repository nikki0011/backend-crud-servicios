export const crearUsuario = async (req, res) => {
  try {
    // console.log(req.body);
    // const servicioNuevo = new Servicio(req.body);
    // // aqui quiero guardar en la BD
    // await servicioNuevo.save();
    res.status(201).json({ mensaje: "El usuario fue creado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Ocurrio un error al crear el ussuario" });
  }
};