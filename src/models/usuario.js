import mongoose, { Schema } from "mongoose";

const UsuarioSchema = new Schema(
  {
    nombreUsuario: {
      type: String,
      required: true,
      unique: true,
      minLength: 4,
      maxLength: 50,
      trim: true
  },
    email: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: (valor) => {
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(valor);
        },
      },
    },
    password: {
      type: String,
      required: true,
      validate: {
        validator: (valor) => {
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8,15}/.test(valor);
        },
      },
    },
    rol: {
      type: String,
      required: true,
      enum: ['Admin', 'Cliente']
    }
  },
  {
    timestamps: true,
  },
);

const Servicio =  mongoose.model('usuario',ServicioSchema)

export default Usuario
