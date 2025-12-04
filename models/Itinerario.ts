import mongoose, { Schema, model, models } from "mongoose";

const ItinerarioSchema = new Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    destinos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Destino",
      }
    ],
    notas: {
      type: String,
      default: "",
    },
    fechaInicio: {
      type: Date,
    },
    fechaFin: {
      type: Date,
    }
  },
  { timestamps: true }
);

const Itinerario = models.Itinerario || model("Itinerario", ItinerarioSchema);
export default Itinerario;
