import mongoose, { Schema, model, models } from "mongoose";

const CategoriaSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    descripcion: {
      type: String,
      required: true,
    }
  },
  { timestamps: true }
);

const Categoria = models.Categoria || model("Categoria", CategoriaSchema);
export default Categoria;
