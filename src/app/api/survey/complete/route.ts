import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { calculateResult } from "@/lib/scoring";

const schema = z.object({ sessionId: z.string().cuid() });

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Cuerpo de solicitud inválido" }, { status: 400 });

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "sessionId inválido" }, { status: 400 });
  }
  const { sessionId } = parsed.data;

  // Load session with all responses
  const session = await prisma.surveySession.findUnique({
    where: { id: sessionId },
    include: {
      responses: {
        include: {
          question: { select: { area: true } },
          option: {
            select: { cepedaScore: true, espriellaScore: true, isNeutral: true },
          },
        },
      },
    },
  });
  if (!session) return NextResponse.json({ error: "Sesión no encontrada" }, { status: 404 });
  if (session.completed) return NextResponse.json({ error: "Sesión ya completada" }, { status: 409 });

  // Validate all questions are answered before accepting completion
  const totalQuestions = await prisma.question.count();
  if (session.responses.length < totalQuestions) {
    return NextResponse.json(
      { error: "Cuestionario incompleto", answered: session.responses.length, total: totalQuestions },
      { status: 422 }
    );
  }

  const calculatedResult = calculateResult(
    sessionId,
    session.responses as Parameters<typeof calculateResult>[1]
  );

  // Atomic completion: claim the session and create the result in a single transaction.
  // Using updateMany with `completed: false` as a compare-and-swap guard prevents
  // two concurrent requests from both completing the same session.
  try {
    await prisma.$transaction(async (tx) => {
      const claimed = await tx.surveySession.updateMany({
        where: { id: sessionId, completed: false },
        data:  { completed: true, completedAt: new Date() },
      });

      if (claimed.count === 0) {
        throw Object.assign(new Error("ALREADY_COMPLETED"), { code: 409 });
      }

      await tx.result.create({
        data: {
          sessionId,
          cepedaTotal:      calculatedResult.cepedaTotal,
          espriellaTotal:   calculatedResult.espriellaTotal,
          cepedaPercent:    calculatedResult.cepedaPercent,
          espriellaPercent: calculatedResult.espriellaPercent,
          winner:           calculatedResult.winner,
          areaResults:      calculatedResult.areaResults as object,
        },
      });
    });
  } catch (e) {
    if (e instanceof Error && e.message === "ALREADY_COMPLETED") {
      return NextResponse.json({ error: "Sesión ya completada" }, { status: 409 });
    }
    throw e;
  }

  return NextResponse.json({ sessionId, winner: calculatedResult.winner }, { status: 200 });
}
