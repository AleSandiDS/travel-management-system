import { NextResponse } from "next/server";
import User from "@/models/user";
import { connectDB } from "@/lib/db";

export async function POST(req: Request) {
  await connectDB();

  const { nombre, correo, contrasena } = await req.json();

  if (!nombre || !correo || !contrasena)
    return NextResponse.json({ error: "Faltan datos." }, { status: 400 });

  const existe = await User.findOne({ correo });
  if (existe)
    return NextResponse.json({ error: "Correo ya registrado." }, { status: 409 });

  const nuevo = await User.create({ nombre, correo, contrasena });

  return NextResponse.json(
    { mensaje: "Usuario registrado", usuario: nuevo },
    { status: 201 }
  );
}
