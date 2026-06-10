import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Area } from "@/types";

const AREAS: Area[] = ["economia", "salud", "educacion", "seguridad", "estado", "ambiente_campo", "cierre"];

export async function GET() {
  try {
    const [results, completedSessions] = await Promise.all([
      prisma.result.findMany({
        select: { winner: true, cepedaPercent: true, espriellaPercent: true, areaResults: true },
      }),
      prisma.surveySession.findMany({
        where: { completed: true, completedAt: { not: null } },
        select: { createdAt: true, completedAt: true },
      }),
    ]);

    const total = results.length;

    let avgCompletionMinutes = 0;
    if (completedSessions.length > 0) {
      const totalMs = completedSessions.reduce(
        (sum, s) => sum + (s.completedAt!.getTime() - s.createdAt.getTime()),
        0
      );
      avgCompletionMinutes = Math.round(totalMs / completedSessions.length / 60_000);
    }

    const emptyAreaStats = AREAS.map((area) => ({ area, avgCepeda: 0, avgEspriella: 0 }));

    if (total === 0) {
      return NextResponse.json({
        stats: {
          totalCompleted: 0,
          cepedaWins: 0, espriellaWins: 0, ties: 0,
          cepedaPercent: 0, espriellaPercent: 0,
          avgCepedaAffinity: 0, avgEspriellaAffinity: 0,
          avgCompletionMinutes,
          areaStats: emptyAreaStats,
        },
      });
    }

    const cepedaWins = results.filter((r) => r.winner === "Ivan Cepeda").length;
    const espriellaWins = results.filter((r) => r.winner === "Abelardo de la Espriella").length;
    const ties = total - cepedaWins - espriellaWins;

    const cepedaPercent = Math.round((cepedaWins / total) * 100);
    const espriellaPercent = Math.round((espriellaWins / total) * 100);
    const avgCepedaAffinity = Math.round(results.reduce((s, r) => s + r.cepedaPercent, 0) / total);
    const avgEspriellaAffinity = Math.round(results.reduce((s, r) => s + r.espriellaPercent, 0) / total);

    const areaStats = AREAS.map((area) => {
      const areaResults = results.flatMap((r) => {
        const ar = (
          r.areaResults as Array<{ area: Area; cepedaScore: number; espriellaScore: number; maxPossible: number }>
        ).filter((a) => a.area === area);
        return ar;
      });
      const count = areaResults.length;
      return {
        area,
        avgCepeda: count > 0 ? areaResults.reduce((s, a) => s + (a.cepedaScore / a.maxPossible) * 100, 0) / count : 0,
        avgEspriella: count > 0 ? areaResults.reduce((s, a) => s + (a.espriellaScore / a.maxPossible) * 100, 0) / count : 0,
      };
    });

    return NextResponse.json({
      stats: {
        totalCompleted: total,
        cepedaWins, espriellaWins, ties,
        cepedaPercent, espriellaPercent,
        avgCepedaAffinity, avgEspriellaAffinity,
        avgCompletionMinutes,
        areaStats,
      },
    });
  } catch {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
