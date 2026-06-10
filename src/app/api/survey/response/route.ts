import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  sessionId:  z.string().cuid(),
  questionId: z.string().cuid(),
  optionId:   z.string().cuid(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Cuerpo de solicitud inválido" }, { status: 400 });

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
  }
  const { sessionId, questionId, optionId } = parsed.data;

  try {
    // Validate session exists and is still open
    const session = await prisma.surveySession.findUnique({
      where: { id: sessionId },
      select: { id: true, completed: true },
    });
    if (!session)          return NextResponse.json({ error: "Sesión no encontrada" }, { status: 404 });
    if (session.completed) return NextResponse.json({ error: "Sesión ya completada" }, { status: 409 });

    // Validate optionId belongs to questionId (prevents injecting foreign options)
    const option = await prisma.option.findFirst({
      where: { id: optionId, questionId },
      select: { id: true },
    });
    if (!option) {
      return NextResponse.json({ error: "Opción no válida para esta pregunta" }, { status: 422 });
    }

    const response = await prisma.response.upsert({
      where:  { sessionId_questionId: { sessionId, questionId } },
      update: { optionId },
      create: { sessionId, questionId, optionId },
    });

    return NextResponse.json({ response }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Error al guardar la respuesta" }, { status: 500 });
  }
}
