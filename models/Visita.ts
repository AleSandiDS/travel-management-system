import mongoose, { Schema, model, models } from "mongoose";

const VisitaSchema = new Schema(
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
    fecha: {
      type: Date,
      default: Date.now,
    }
  },
  { timestamps: true }
);

const Visita = models.Visita || model("Visita", VisitaSchema);
export default Visita;
