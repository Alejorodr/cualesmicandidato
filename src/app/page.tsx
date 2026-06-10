"use client";

/* Hallmark · macrostructure: Stat-Led · tone: editorial civic · anchor hue: amber 72
 * genre: editorial · theme: Almanac · nav: N6 Newspaper masthead · footer: Ft2 Inline single line
 * H4 knobs: number-style=tabular display, qualifier=stacked-below, secondary-stats=row-of-four
 */

import Link from "next/link";
import Nav from "@/components/Nav";
import ShareButton from "@/components/ShareButton";
import { useEffect, useState } from "react";

const SECONDARY_STATS = [
  { value: "30", label: "preguntas ciudadanas" },
  { value: "7", label: "áreas temáticas" },
  { value: "2", label: "candidatos evaluados" },
  { value: "0", label: "datos personales pedidos" },
];

const HOW_STEPS = [
  { num: "01", heading: "Responde 30 preguntas", body: "Tarjetas individuales sobre economía, salud, educación, seguridad, Estado, ambiente y prioridades." },
  { num: "02", heading: "Tus respuestas se anonimizan", body: "No pedimos nombre, correo ni cédula. Cada sesión es anónima desde el inicio." },
  { num: "03", heading: "Descubre tu candidato", body: "Un algoritmo compara tus posiciones con el programa documentado de cada candidato." },
  { num: "04", heading: "Recibe tu resultado", body: "Un tablero visual muestra cuál es tu candidato y el detalle por cada área temática." },
];

function useAvgMinutes() {
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((data) => {
        const m = data?.stats?.avgCompletionMinutes;
        if (typeof m === "number" && m > 0) setMinutes(m);
      })
      .catch(() => {});
  }, []);

  return minutes;
}

export default function HomePage() {
  const avgMinutes = useAvgMinutes();

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-paper)" }}>
      <Nav />

      <main>
        {/* ── HERO STAT ──────────────────────────────────────────── */}
        <section
          style={{
            padding: "var(--space-4xl) var(--space-xl) var(--space-3xl)",
            maxWidth: "52rem",
            marginInline: "auto",
          }}
        >
          {/* Kicker */}
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "var(--space-lg)",
            }}
          >
            Elecciones presidenciales Colombia 2026
          </p>

          {/* Hero stat */}
          <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-md)", flexWrap: "wrap", marginBottom: "var(--space-md)" }}>
            <span
              className="tnum"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-hero-stat)",
                fontWeight: 500,
                color: "var(--color-ink)",
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
              }}
              aria-hidden="true"
            >
              30
            </span>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 4vw + 0.5rem, 2.8rem)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                color: "var(--color-ink)",
                maxWidth: "22ch",
              }}
            >
              preguntas para descubrir cuál es tu candidato presidencial.
            </h1>
          </div>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-md)",
              color: "var(--color-ink-2)",
              lineHeight: 1.6,
              maxWidth: "52ch",
              marginBottom: "var(--space-2xl)",
            }}
          >
            Compara tus posiciones ciudadanas con las propuestas documentadas de{" "}
            <strong>Iván Cepeda</strong> y{" "}
            <strong>Abelardo de la Espriella</strong>. Sin partidismos, sin datos personales, con transparencia metodológica.
          </p>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "var(--space-md)" }}>
            <Link
              href="/cuestionario"
              style={{
                display: "inline-block",
                padding: "var(--space-md) var(--space-2xl)",
                border: "2px solid var(--color-ink)",
                borderRadius: "var(--radius-sm)",
                background: "var(--color-ink)",
                color: "var(--color-paper)",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-base)",
                fontWeight: 500,
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: `background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out)`,
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "var(--color-accent)";
                el.style.borderColor = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "var(--color-ink)";
                el.style.borderColor = "var(--color-ink)";
              }}
            >
              Comenzar cuestionario →
            </Link>

            {avgMinutes !== null && (
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  color: "var(--color-accent)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Estás a {avgMinutes} {avgMinutes === 1 ? "minuto" : "minutos"} de cambiar tu país
              </p>
            )}

            <ShareButton
              title="¿Cuál es mi candidato? · Colombia 2026"
              text="Descubre cuál es tu candidato presidencial con este cuestionario ciudadano neutral. Sin datos personales, sin partidismos."
            />
          </div>

          <p
            style={{
              marginTop: "var(--space-lg)",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-muted)",
              letterSpacing: "0.04em",
            }}
          >
            Disponible en escritorio, tablet y móvil
          </p>
        </section>

        {/* Hairline divider */}
        <hr style={{ maxWidth: "52rem", margin: "0 var(--space-xl)" }} />

        {/* ── SECONDARY STATS ────────────────────────────────────── */}
        <section
          aria-label="Características del cuestionario"
          style={{
            padding: "var(--space-2xl) var(--space-xl)",
            maxWidth: "52rem",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "var(--space-lg)",
            }}
          >
            {SECONDARY_STATS.map(({ value, label }) => (
              <div key={label}>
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
                  {value}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)",
                    color: "var(--color-muted)",
                    lineHeight: 1.4,
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr style={{ maxWidth: "52rem", marginInline: "auto", margin: "0 var(--space-xl)" }} />

        {/* ── HOW IT WORKS (F4 Step Sequence) ────────────────────── */}
        <section
          aria-labelledby="como-funciona"
          style={{
            padding: "var(--space-3xl) var(--space-xl)",
            maxWidth: "52rem",
            marginInline: "auto",
          }}
        >
          <h2
            id="como-funciona"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-2xl)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "var(--color-ink)",
              marginBottom: "var(--space-2xl)",
            }}
          >
            ¿Cómo funciona?
          </h2>

          <div className="flex flex-col gap-xl">
            {HOW_STEPS.map(({ num, heading, body }) => (
              <div
                key={num}
                style={{
                  display: "grid",
                  gridTemplateColumns: "3.5rem 1fr",
                  gap: "var(--space-lg)",
                  alignItems: "start",
                }}
              >
                <span
                  className="tnum"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-lg)",
                    fontWeight: 500,
                    color: "var(--color-accent)",
                    lineHeight: 1.2,
                  }}
                >
                  {num}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "var(--text-lg)",
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                      color: "var(--color-ink)",
                      marginBottom: "var(--space-xs)",
                    }}
                  >
                    {heading}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "var(--text-base)",
                      color: "var(--color-ink-2)",
                      lineHeight: 1.6,
                      maxWidth: "52ch",
                    }}
                  >
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA STRIP ──────────────────────────────────────────── */}
        <section
          style={{
            borderTop: "1px solid var(--color-rule)",
            padding: "var(--space-3xl) var(--space-xl)",
            maxWidth: "52rem",
            marginInline: "auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-xl)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--color-ink)",
              marginBottom: "var(--space-lg)",
            }}
          >
            Tu voto informado empieza con una pregunta.
          </p>
          <Link
            href="/cuestionario"
            style={{
              display: "inline-block",
              padding: "var(--space-md) var(--space-2xl)",
              border: "1px solid var(--color-ink)",
              borderRadius: "var(--radius-sm)",
              background: "transparent",
              color: "var(--color-ink)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-base)",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: `background-color var(--dur-short) var(--ease-out)`,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--color-paper-3)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")}
          >
            Comenzar cuestionario →
          </Link>
        </section>
      </main>

      {/* ── FOOTER Ft2 Inline single line ──────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--color-rule)",
          padding: "var(--space-lg) var(--space-xl)",
        }}
      >
        <div
          style={{
            maxWidth: "52rem",
            marginInline: "auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "var(--space-md)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-muted)",
            }}
          >
            ¿Cuál es mi candidato? · Colombia 2026 · Herramienta ciudadana neutral
          </span>
          <nav aria-label="Pie de página">
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                gap: "var(--space-lg)",
                flexWrap: "wrap",
              }}
            >
              {[
                { href: "/metodologia", label: "Metodología" },
                { href: "/fuentes", label: "Fuentes" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xs)",
                      color: "var(--color-muted)",
                      textDecoration: "underline",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
