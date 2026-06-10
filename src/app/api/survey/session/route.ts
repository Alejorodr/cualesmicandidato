import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function POST() {
  try {
    const session = await prisma.surveySession.create({ data: {} });
    const questions = await prisma.question.findMany({
      orderBy: { order: "asc" },
      include: {
        options: { orderBy: { order: "asc" } },
      },
    });

    const questionsWithShuffledOptions = questions.map((q) => ({
      ...q,
      options: shuffle(q.options),
    }));

    return NextResponse.json(
      { sessionId: session.id, questions: questionsWithShuffledOptions },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Error al crear la sesión" }, { status: 500 });
  }
}
