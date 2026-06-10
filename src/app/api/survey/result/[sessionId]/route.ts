import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const paramsSchema = z.object({ sessionId: z.string().cuid() });

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const raw = await params;
  const parsed = paramsSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "ID de sesión inválido" }, { status: 400 });
  }
  const { sessionId } = parsed.data;

  try {
    const result = await prisma.result.findUnique({ where: { sessionId } });
    if (!result) return NextResponse.json({ error: "Resultado no encontrado" }, { status: 404 });

    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Error al obtener el resultado" }, { status: 500 });
  }
}
