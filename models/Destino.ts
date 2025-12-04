import mongoose, { Schema, model, models } from "mongoose";

const DestinoSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    pais: {
      type: String,
      required: true,
    },
    descripcion: {
      type: String,
      required: true,
    },
    categoria: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categoria",
      required: true,
    },
    imagenes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Imagen",
      },
    ],
    ratingPromedio: {
      type: Number,
      default: 0,
    },
    coordenadas: {
      lat: {
        type: Number,
      },
      lng: {
        type: Number,
      },
    }
  },
  { timestamps: true }
);

const Destino = models.Destino || model("Destino", DestinoSchema);
export default Destino;
