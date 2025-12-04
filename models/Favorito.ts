import mongoose, { Schema, model, models } from "mongoose";

const FavoritoSchema = new Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    destino: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Destino",
      required: true,
    },
    fechaAgregado: {
      type: Date,
      default: Date.now,
    }
  },
  { timestamps: true }
);

const Favorito = models.Favorito || model("Favorito", FavoritoSchema);
export default Favorito;
