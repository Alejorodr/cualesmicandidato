import { notFound } from "next/navigation";
import { cache } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Nav from "@/components/Nav";
import ResultBoard from "@/components/ResultBoard";
import AreaExplanation from "@/components/AreaExplanation";
import ShareButton from "@/components/ShareButton";
import type { SurveyResult, AreaResult } from "@/types";

interface Props { params: Promise<{ sessionId: string }> }

// Cached per-request so generateMetadata and the page component share one DB round-trip
const getResult = cache((sessionId: string) =>
  prisma.result.findUnique({ where: { sessionId } })
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sessionId } = await params;
  const result = await getResult(sessionId);
  if (!result) return {};

  const title =
    result.winner === "Empate"
      ? "Empate entre candidatos · Mi resultado"
      : `Mi candidato: ${result.winner} · Mi resultado`;

  const description = `Tengo ${result.cepedaPercent}% de afinidad con Iván Cepeda y ${result.espriellaPercent}% con Abelardo de la Espriella. ¿Cuál es el tuyo?`;

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function ResultadoPage({ params }: Props) {
  const { sessionId } = await params;
  const result = await getResult(sessionId);
  if (!result) notFound();

  const surveyResult: SurveyResult = {
    sessionId: result.sessionId,
    cepedaTotal: result.cepedaTotal,
    espriellaTotal: result.espriellaTotal,
    cepedaPercent: result.cepedaPercent,
    espriellaPercent: result.espriellaPercent,
    winner: result.winner,
    areaResults: result.areaResults as unknown as AreaResult[],
  };

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-paper)" }}>
      <Nav />

      <main
        style={{
          maxWidth: "52rem",
          marginInline: "auto",
          padding: "var(--space-3xl) var(--space-xl) var(--space-4xl)",
        }}
      >
        {/* Section head */}
        <div style={{ marginBottom: "var(--space-2xl)" }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "var(--space-sm)",
            }}
          >
            Resultado de tu cuestionario ciudadano
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-display-s)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "var(--color-ink)",
            }}
          >
            Tu perfil programático
          </h1>
        </div>

        {/* Board game result */}
        <div style={{ marginBottom: "var(--space-3xl)" }}>
          <ResultBoard result={surveyResult} />
        </div>

        {/* Area breakdown */}
        <div style={{ marginBottom: "var(--space-3xl)" }}>
          <AreaExplanation areaResults={surveyResult.areaResults} />
        </div>

        {/* CTA Panorama */}
        <div
          style={{
            marginBottom: "var(--space-3xl)",
            padding: "var(--space-xl)",
            border: "1px solid var(--color-rule)",
            borderRadius: "var(--radius-md)",
            background: "var(--color-paper-2)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-md)",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                letterSpacing: "0.10em",
                textTransform: "uppercase",
                color: "var(--color-accent)",
                marginBottom: "var(--space-xs)",
              }}
            >
              Panorama ciudadano · en tiempo real
            </p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-lg)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "var(--color-ink)",
                marginBottom: "var(--space-xs)",
              }}
            >
              ¿Quieres saber cómo piensa Colombia?
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--color-ink-2)",
                lineHeight: 1.5,
                maxWidth: "52ch",
              }}
            >
              Mira los resultados agregados y anónimos de todas las personas que han completado el cuestionario: distribución por candidato, afinidad promedio y detalle por cada área temática.
            </p>
          </div>
          <Link
            href="/panorama"
            style={{
              display: "inline-block",
              padding: "var(--space-sm) var(--space-xl)",
              background: "var(--color-ink)",
              color: "var(--color-paper)",
              border: "2px solid var(--color-ink)",
              borderRadius: "var(--radius-sm)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              fontWeight: 500,
              textDecoration: "none",
              whiteSpace: "nowrap",
              alignSelf: "flex-start",
            }}
          >
            Ver cómo piensa Colombia →
          </Link>
        </div>

        {/* Disclaimer */}
        <div
          style={{
            borderTop: "1px solid var(--color-rule)",
            paddingTop: "var(--space-xl)",
            marginBottom: "var(--space-xl)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              color: "var(--color-muted)",
              lineHeight: 1.6,
              maxWidth: "60ch",
            }}
          >
            Este resultado refleja la afinidad entre tus respuestas y las posiciones documentadas de cada candidato,
            no una recomendación de voto. La metodología completa está disponible en la sección de metodología.
          </p>
        </div>

        {/* Program link CTA */}
        {(() => {
          const programLinks: Record<string, { label: string; url: string }> = {
            "Ivan Cepeda": {
              label: "Ver propuestas de Iván Cepeda →",
              url: "https://www.presidenteivancepeda.com/",
            },
            "Abelardo de la Espriella": {
              label: "Ver propuestas de Abelardo de la Espriella →",
              url: "https://defensoresdelapatria.com/",
            },
          };
          const candidate = programLinks[surveyResult.winner];
          if (!candidate) return null;
          return (
            <div
              style={{
                marginBottom: "var(--space-2xl)",
                padding: "var(--space-xl)",
                border: "2px solid var(--color-ink)",
                borderRadius: "var(--radius-md)",
                background: "var(--color-paper-2)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  letterSpacing: "0.10em",
                  textTransform: "uppercase",
                  color: "var(--color-accent)",
                  marginBottom: "var(--space-sm)",
                }}
              >
                El candidato con mayor afinidad
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-base)",
                  color: "var(--color-ink-2)",
                  lineHeight: 1.5,
                  marginBottom: "var(--space-lg)",
                }}
              >
                Conoce las propuestas completas de <strong>{surveyResult.winner}</strong> para profundizar en los temas que más te importaron.
              </p>
              <a
                href={candidate.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "var(--space-sm) var(--space-xl)",
                  background: "var(--color-ink)",
                  color: "var(--color-paper)",
                  border: "2px solid var(--color-ink)",
                  borderRadius: "var(--radius-sm)",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {candidate.label}
              </a>
            </div>
          );
        })()}

        {/* Actions */}
        <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
          <ShareButton
            title="Mi resultado · ¿Cuál es mi candidato? · Colombia 2026"
            text="Descubrí cuál es mi candidato presidencial con este cuestionario ciudadano. ¿Cuál es el tuyo?"
          />
          <Link
            href="/cuestionario"
            style={{
              display: "inline-block",
              padding: "var(--space-sm) var(--space-lg)",
              border: "1px solid var(--color-ink)",
              borderRadius: "var(--radius-sm)",
              background: "transparent",
              color: "var(--color-ink)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Repetir cuestionario
          </Link>
          <Link
            href="/metodologia"
            style={{
              display: "inline-block",
              padding: "var(--space-sm) var(--space-lg)",
              border: "1px solid var(--color-rule)",
              borderRadius: "var(--radius-sm)",
              background: "transparent",
              color: "var(--color-ink-2)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Ver metodología
          </Link>
        </div>
      </main>
    </div>
  );
}
