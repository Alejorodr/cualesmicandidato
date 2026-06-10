"use client";

import { motion } from "framer-motion";
import type { SurveyResult } from "@/types";

interface Props { result: SurveyResult }

const CELL_COUNT = 30;

function buildSnakePath(): number[] {
  const path: number[] = [];
  for (let row = 0; row < 5; row++) {
    const cells = [1, 2, 3, 4, 5, 6].map((col) =>
      row % 2 === 0 ? row * 6 + col : row * 6 + (7 - col)
    );
    path.push(...cells);
  }
  return path; // [1..30] in snake order
}

const snakePath = buildSnakePath();

function positionToCell(percent: number): number {
  return Math.min(CELL_COUNT, Math.max(1, Math.round((percent / 100) * CELL_COUNT)));
}

export default function ResultBoard({ result }: Props) {
  const cepedaCell = positionToCell(result.cepedaPercent);
  const espriellaCell = positionToCell(result.espriellaPercent);
  const isTie = result.winner === "Empate";

  return (
    <section
      aria-label="Tablero de resultados"
      style={{
        background: "var(--color-paper)",
        border: `1px solid var(--color-rule)`,
        borderRadius: "var(--radius-lg)",
        padding: "var(--space-xl)",
      }}
    >
      {/* Header */}
      <div className="mb-xl">
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-muted)",
            marginBottom: "var(--space-xs)",
          }}
        >
          Tu candidato según tus respuestas
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-display-s)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "var(--color-ink)",
          }}
        >
          {isTie ? "Empate entre candidatos" : `Tu candidato: ${result.winner}`}
        </h2>
      </div>

      {/* Affinity percentages */}
      <div
        className="grid gap-md mb-2xl"
        style={{ gridTemplateColumns: "1fr 1fr" }}
      >
        {[
          { name: "Iván Cepeda", short: "IC", percent: result.cepedaPercent },
          { name: "A. de la Espriella", short: "AE", percent: result.espriellaPercent },
        ].map(({ name, short, percent }) => (
          <div
            key={name}
            style={{
              background: "var(--color-paper-2)",
              border: `1px solid var(--color-rule)`,
              borderRadius: "var(--radius-md)",
              padding: "var(--space-lg)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-muted)",
                marginBottom: "var(--space-xs)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              {short}
            </p>
            <p
              className="tnum"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-3xl)",
                fontWeight: 500,
                color: "var(--color-ink)",
                lineHeight: 1,
                marginBottom: "var(--space-xs)",
              }}
            >
              {percent}%
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--color-muted)",
              }}
            >
              {name}
            </p>
          </div>
        ))}
      </div>

      {/* Board game grid */}
      <div className="mb-2xl">
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-muted)",
            marginBottom: "var(--space-md)",
          }}
        >
          Tablero de 30 casillas
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "4px",
          }}
          role="img"
          aria-label="Tablero de juego con posiciones de los candidatos"
        >
          {snakePath.map((cellNum, idx) => {
            const hasCepeda = cellNum === cepedaCell;
            const hasEspriella = cellNum === espriellaCell;
            const hasBoth = hasCepeda && hasEspriella;
            return (
              <div
                key={idx}
                style={{
                  aspectRatio: "1",
                  borderRadius: "var(--radius-sm)",
                  background: hasBoth
                    ? "var(--color-area-estado)"
                    : hasCepeda
                    ? "var(--color-cepeda)"
                    : hasEspriella
                    ? "var(--color-espriella)"
                    : "var(--color-paper-3)",
                  border: `1px solid var(--color-rule)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  fontSize: "var(--text-xs)",
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-muted)",
                  fontWeight: hasCepeda || hasEspriella ? 600 : 400,
                }}
                aria-label={
                  hasBoth
                    ? `Casilla ${cellNum}: ambos candidatos`
                    : hasCepeda
                    ? `Casilla ${cellNum}: Iván Cepeda`
                    : hasEspriella
                    ? `Casilla ${cellNum}: De la Espriella`
                    : `Casilla ${cellNum}`
                }
              >
                {hasBoth ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.01, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ fontSize: "1rem" }}
                    title="Ambos candidatos"
                  >
                    ⚖
                  </motion.span>
                ) : hasCepeda ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ fontSize: "1rem" }}
                    title="Iván Cepeda"
                  >
                    🔵
                  </motion.span>
                ) : hasEspriella ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ fontSize: "1rem" }}
                    title="Abelardo de la Espriella"
                  >
                    🔴
                  </motion.span>
                ) : (
                  <span style={{ color: "var(--color-rule)", fontSize: "var(--text-xs)" }}>
                    {cellNum}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-md mt-md">
          {[
            { label: "Iván Cepeda", marker: "🔵", cell: cepedaCell },
            { label: "Abelardo de la Espriella", marker: "🔴", cell: espriellaCell },
          ].map(({ label, marker, cell }) => (
            <p
              key={label}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-muted)",
                display: "flex",
                alignItems: "center",
                gap: "var(--space-xs)",
              }}
            >
              <span>{marker}</span>
              <span>
                {label} — casilla {cell}
              </span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
