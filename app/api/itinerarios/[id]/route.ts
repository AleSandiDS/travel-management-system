import { NextResponse } from "next/server";
import Itinerario from "@/models/Itinerario";
import { connectDB } from "@/lib/db";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const itinerario = await Itinerario.findById(params.id)
      .populate("usuario", "nombre correo")
      .populate("destinos");

    if (!itinerario) {
      return NextResponse.json(
        { error: "Itinerario no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(itinerario, { status: 200 });
  } catch (error) {
    console.error("Error obteniendo itinerario:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await req.json();

    const actualizado = await Itinerario.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    if (!actualizado) {
      return NextResponse.json(
        { error: "Itinerario no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(actualizado, { status: 200 });
  } catch (error) {
    console.error("Error actualizando itinerario:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const eliminado = await Itinerario.findByIdAndDelete(params.id);

    if (!eliminado) {
      return NextResponse.json(
        { error: "Itinerario no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { mensaje: "Itinerario eliminado correctamente" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error eliminando itinerario:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
