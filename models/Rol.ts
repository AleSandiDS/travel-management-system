import mongoose, { Schema, model, models } from "mongoose";

const RolSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
      enum: ["usuario", "admin", "editor", "analista"],
    },
    permisos: {
      type: [String],
      default: [],
    }
  },
  { timestamps: true }
);

const Rol = models.Rol || model("Rol", RolSchema);
export default Rol;
