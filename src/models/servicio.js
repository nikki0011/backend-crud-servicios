import mongoose, { Schema } from "mongoose";

const ServicioSchema = new Schema(
  {
    nombreServicio: {
      type: String,
      require: true,
      unique: true,
      minLength: 5,
      maxLength: 100,
      trim: true,
    },
    precio: {
      type: Number,
      require: true,
      min: 50,
    },
    imagen: {
      type: String,
      require: true,
      validate: {
        validator: (valor) => {
          /^https:\/\/.+\.(jpg|jpeg|png|webp|avif|svg)$/.test(valor);
        },
      },
    },
    categoria: {
      type: String,
      requiere: true,
      enum: ["Desarrollo Web", "Backend & API", "Consultoria"],
    },
    descripcion: {
      type: String,
      require: true,
      minLength: 10,
      maxLength: 500,
    },
  },
  {
    timestamps: true,
  },
);

const Servicio =  mongoose.model('servicio',ServicioSchema)

export default Servivio
