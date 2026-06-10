import type { Area, AreaResult, Compliance, SurveyResult } from "@/types";

interface RawResponse {
  questionId: string;
  question: { area: Area };
  option: {
    cepedaScore: number;
    espriellaScore: number;
    isNeutral: boolean;
  };
}

const AREA_MAX_SCORES: Record<Area, number> = {
  economia: 5 * 2,
  salud: 4 * 2,
  educacion: 4 * 2,
  seguridad: 4 * 2,
  estado: 5 * 2,
  ambiente_campo: 4 * 2,
  cierre: 4 * 2,
};

function complianceLevel(score: number, max: number, neutralCount: number, total: number): Compliance {
  if (total > 0 && neutralCount === total) return "sin_informacion";
  const ratio = score / max;
  if (ratio >= 0.7) return "alto";
  if (ratio >= 0.35) return "parcial";
  return "bajo";
}

export function calculateResult(sessionId: string, responses: RawResponse[]): SurveyResult {
  let cepedaTotal = 0;
  let espriellaTotal = 0;

  const areaMap = new Map<Area, { cepeda: number; espriella: number; neutral: number; count: number }>();

  for (const r of responses) {
    const area = r.question.area;
    if (!areaMap.has(area)) {
      areaMap.set(area, { cepeda: 0, espriella: 0, neutral: 0, count: 0 });
    }
    const entry = areaMap.get(area)!;
    const cs = Math.max(0, r.option.cepedaScore);
    const es = Math.max(0, r.option.espriellaScore);
    entry.cepeda += cs;
    entry.espriella += es;
    entry.count += 1;
    if (r.option.isNeutral) entry.neutral += 1;
    cepedaTotal += cs;
    espriellaTotal += es;
  }

  const totalMax = Object.values(AREA_MAX_SCORES).reduce((a, b) => a + b, 0);
  const cepedaPercent = totalMax > 0 ? Math.round((cepedaTotal / totalMax) * 100) : 0;
  const espriellaPercent = totalMax > 0 ? Math.round((espriellaTotal / totalMax) * 100) : 0;

  const winner =
    cepedaTotal > espriellaTotal
      ? "Ivan Cepeda"
      : espriellaTotal > cepedaTotal
      ? "Abelardo de la Espriella"
      : "Empate";

  const areaResults: AreaResult[] = [];
  for (const [area, data] of areaMap.entries()) {
    const max = AREA_MAX_SCORES[area];
    areaResults.push({
      area,
      cepedaScore: data.cepeda,
      espriellaScore: data.espriella,
      maxPossible: max,
      cepedaCompliance: complianceLevel(data.cepeda, max, data.neutral, data.count),
      espriellaCompliance: complianceLevel(data.espriella, max, data.neutral, data.count),
    });
  }

  return {
    sessionId,
    cepedaTotal,
    espriellaTotal,
    cepedaPercent,
    espriellaPercent,
    winner,
    areaResults,
  };
}
