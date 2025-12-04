import mongoose, { Schema, model, models } from "mongoose";

const ReporteSchema = new Schema(
  {
    tipo: {
      type: String,
      required: true,
      enum: [
        "destinos_mas_visitados",
        "destinos_mas_favoritos",
        "usuarios_activos",
        "tendencias",
        "custom"
      ],
    },
    parametros: {
      type: Object,
      default: {},
    },
    resultado: {
      type: Object,
      default: {},
    },
    generadoPor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fechaGenerado: {
      type: Date,
      default: Date.now,
    }
  },
  { timestamps: true }
);

const Reporte = models.Reporte || model("Reporte", ReporteSchema);
export default Reporte;
