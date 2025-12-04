import mongoose, { Schema, model, models } from "mongoose";

const ComentarioSchema = new Schema(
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
    comentario: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    }
  },
  { timestamps: true }
);

const Comentario = models.Comentario || model("Comentario", ComentarioSchema);
export default Comentario;
