import mongoose, { Schema, model, models } from "mongoose";

const EstadisticaSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
    },
    valor: {
      type: Number,
      default: 0,
    },
    detalles: {
      type: Object,
      default: {},
    },
    fechaActualizacion: {
      type: Date,
      default: Date.now,
    }
  },
  { timestamps: true }
);

const Estadistica =
  models.Estadistica || model("Estadistica", EstadisticaSchema);

export default Estadistica;
