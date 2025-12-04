import mongoose, { Schema, model, models } from "mongoose";

const ImagenSchema = new Schema(
  {
    url: {
      type: String,
      required: true,
    },
    tipo: {
      type: String,
      enum: ["banner", "miniatura", "galeria"],
      default: "galeria",
    },
    destino: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Destino",
      required: true,
    },
    descripcion: {
      type: String,
      default: "",
    }
  },
  { timestamps: true }
);

const Imagen = models.Imagen || model("Imagen", ImagenSchema);
export default Imagen;
