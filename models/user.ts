import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    nombre: { type: String, required: true },
    correo: { type: String, required: true, unique: true, lowercase: true },
    contrasena: { type: String, required: true },
    rol: { type: String, default: "usuario" },
  },
  { timestamps: true }
);

export default models.User || model("User", UserSchema);
