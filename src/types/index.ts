export type Area =
  | "economia"
  | "salud"
  | "educacion"
  | "seguridad"
  | "estado"
  | "ambiente_campo"
  | "cierre";

export type Direction = "left" | "right" | "down";

export type Compliance = "alto" | "parcial" | "bajo" | "sin_informacion";

export interface OptionData {
  id: string;
  text: string;
  cepedaScore: number;
  espriellaScore: number;
  direction: Direction;
  cepedaExplanation: string;
  espriellaExplanation: string;
  isNeutral: boolean;
  order: number;
}

export interface QuestionData {
  id: string;
  order: number;
  text: string;
  context: string;
  area: Area;
  options: OptionData[];
}

export interface PublicStats {
  totalCompleted: number;
  cepedaWins: number;
  espriellaWins: number;
  ties: number;
  cepedaPercent: number;
  espriellaPercent: number;
  avgCepedaAffinity: number;
  avgEspriellaAffinity: number;
  avgCompletionMinutes: number;
  areaStats: {
    area: Area;
    avgCepeda: number;
    avgEspriella: number;
  }[];
}

export interface AreaResult {
  area: Area;
  cepedaScore: number;
  espriellaScore: number;
  maxPossible: number;
  cepedaCompliance: Compliance;
  espriellaCompliance: Compliance;
}

export interface SurveyResult {
  sessionId: string;
  cepedaTotal: number;
  espriellaTotal: number;
  cepedaPercent: number;
  espriellaPercent: number;
  winner: string;
  areaResults: AreaResult[];
}

export interface AdminStats {
  totalCompleted: number;
  cepedaWins: number;
  espriellaWins: number;
  ties: number;
  cepedaPercent: number;
  espriellaPercent: number;
  avgCepedaAffinity: number;
  avgEspriellaAffinity: number;
  areaStats: {
    area: Area;
    avgCepeda: number;
    avgEspriella: number;
  }[];
  polarizingQuestions: {
    id: string;
    text: string;
    area: Area;
    polarizationScore: number;
  }[];
  neutralQuestions: {
    id: string;
    text: string;
    area: Area;
    neutralCount: number;
    neutralPercent: number;
  }[];
  responseDistribution: {
    questionId: string;
    questionText: string;
    area: Area;
    options: {
      optionId: string;
      optionText: string;
      count: number;
      percent: number;
    }[];
  }[];
}

export const AREA_LABELS: Record<Area, string> = {
  economia: "Economía",
  salud: "Salud",
  educacion: "Educación",
  seguridad: "Seguridad",
  estado: "Estado",
  ambiente_campo: "Ambiente y Campo",
  cierre: "Prioridades",
};

export const AREA_ORDER: Area[] = [
  "economia",
  "salud",
  "educacion",
  "seguridad",
  "estado",
  "ambiente_campo",
  "cierre",
];
