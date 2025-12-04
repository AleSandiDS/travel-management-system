import { NextResponse } from "next/server";
import Itinerario from "@/models/Itinerario";
import { connectDB } from "@/lib/db";

export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const usuario = searchParams.get("usuario");

    let filtros: any = {};
    if (usuario) filtros.usuario = usuario;

    const itinerarios = await Itinerario.find(filtros)
      .populate("usuario", "nombre correo")
      .populate("destinos");

    return NextResponse.json(itinerarios, { status: 200 });
  } catch (error) {
    console.error("Error obteniendo itinerarios:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const { usuario, nombre, destinos, notas, fechaInicio, fechaFin } = body;

    if (!usuario || !nombre) {
      return NextResponse.json(
        { error: "usuario y nombre son obligatorios" },
        { status: 400 }
      );
    }

    const nuevo = await Itinerario.create({
      usuario,
      nombre,
      destinos: destinos || [],
      notas: notas || "",
      fechaInicio,
      fechaFin,
    });

    return NextResponse.json(nuevo, { status: 201 });
  } catch (error) {
    console.error("Error creando itinerario:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
