import mongoose, { Schema, model, models } from "mongoose";

const LogSchema = new Schema(
  {
    tipo: {
      type: String,
      required: true,
      enum: ["info", "accion", "error", "seguridad"],
    },
    mensaje: {
      type: String,
      required: true,
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    endpoint: {
      type: String,
      default: null,
    },
    fecha: {
      type: Date,
      default: Date.now,
    }
  },
  { timestamps: true }
);

const Log = models.Log || model("Log", LogSchema);
export default Log;
