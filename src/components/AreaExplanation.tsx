"use client";

import type { AreaResult } from "@/types";
import { AREA_LABELS, AREA_ORDER } from "@/types";

interface Props { areaResults: AreaResult[] }

const COMPLIANCE_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  alto:            { label: "Cumplimiento alto",     color: "var(--color-success)",  bg: "oklch(93% 0.06 145)" },
  parcial:         { label: "Cumplimiento parcial",  color: "var(--color-accent)",   bg: "oklch(93% 0.07 72)"  },
  bajo:            { label: "Cumplimiento bajo",     color: "var(--color-error)",    bg: "oklch(93% 0.07 25)"  },
  sin_informacion: { label: "Sin información suf.",  color: "var(--color-neutral)",  bg: "var(--color-paper-3)"},
};

const AREA_BG: Record<string, string> = {
  economia: "var(--color-area-economia)",
  salud: "var(--color-area-salud)",
  educacion: "var(--color-area-educacion)",
  seguridad: "var(--color-area-seguridad)",
  estado: "var(--color-area-estado)",
  ambiente_campo: "var(--color-area-ambiente)",
  cierre: "var(--color-area-cierre)",
};

function ComplianceBadge({ level }: { level: string }) {
  const { label, color, bg } = COMPLIANCE_LABELS[level] ?? COMPLIANCE_LABELS.sin_informacion;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px var(--space-xs)",
        borderRadius: "var(--radius-sm)",
        background: bg,
        color,
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-xs)",
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

export default function AreaExplanation({ areaResults }: Props) {
  return (
    <section aria-label="Resultados por área temática">
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-xl)",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "var(--color-ink)",
          marginBottom: "var(--space-lg)",
        }}
      >
        Afinidad por área temática
      </h3>

      <div className="flex flex-col gap-md">
        {[...areaResults].sort((a, b) => AREA_ORDER.indexOf(a.area) - AREA_ORDER.indexOf(b.area)).map((ar) => {
          const maxPercent = ar.maxPossible;
          const cPct = maxPercent > 0 ? Math.round((ar.cepedaScore / ar.maxPossible) * 100) : 0;
          const ePct = maxPercent > 0 ? Math.round((ar.espriellaScore / ar.maxPossible) * 100) : 0;

          return (
            <article
              key={ar.area}
              style={{
                border: "1px solid var(--color-rule)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                background: "var(--color-paper)",
              }}
            >
              {/* Area header */}
              <div
                style={{
                  background: AREA_BG[ar.area] ?? "var(--color-paper-2)",
                  padding: "var(--space-sm) var(--space-lg)",
                  borderBottom: "1px solid var(--color-rule)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "var(--text-sm)",
                    color: "var(--color-ink)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {AREA_LABELS[ar.area]}
                </p>
              </div>

              <div style={{ padding: "var(--space-lg)" }}>
                {/* Cepeda row */}
                <div className="mb-md">
                  <div className="flex justify-between items-center mb-xs">
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-ink-2)", fontWeight: 500 }}>
                      Iván Cepeda
                    </span>
                    <div className="flex items-center gap-sm">
                      <span className="tnum" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                        {cPct}%
                      </span>
                      <ComplianceBadge level={ar.cepedaCompliance} />
                    </div>
                  </div>
                  <div style={{ height: "6px", background: "var(--color-rule)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${cPct}%`,
                        background: "var(--color-cepeda)",
                        borderRadius: "var(--radius-full)",
                        transition: "width 0.6s var(--ease-out)",
                      }}
                    />
                  </div>
                </div>

                {/* Espriella row */}
                <div>
                  <div className="flex justify-between items-center mb-xs">
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-ink-2)", fontWeight: 500 }}>
                      A. de la Espriella
                    </span>
                    <div className="flex items-center gap-sm">
                      <span className="tnum" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                        {ePct}%
                      </span>
                      <ComplianceBadge level={ar.espriellaCompliance} />
                    </div>
                  </div>
                  <div style={{ height: "6px", background: "var(--color-rule)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${ePct}%`,
                        background: "var(--color-espriella)",
                        borderRadius: "var(--radius-full)",
                        transition: "width 0.6s 0.15s var(--ease-out)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
