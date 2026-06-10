"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import ShareButton from "@/components/ShareButton";
import type { PublicStats, Area } from "@/types";
import { AREA_LABELS, AREA_ORDER } from "@/types";

export default function PanoramaPage() {
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => setStats(d.stats))
      .catch(() => null)
      .finally(() => setLoading(false));
  }, []);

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
        <div style={{ marginBottom: "var(--space-3xl)" }}>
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
            Panorama ciudadano · en tiempo real
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-display-s)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "var(--color-ink)",
              marginBottom: "var(--space-lg)",
            }}
          >
            ¿Cómo piensa Colombia?
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-md)",
              color: "var(--color-ink-2)",
              lineHeight: 1.6,
              maxWidth: "52ch",
              marginBottom: "var(--space-lg)",
            }}
          >
            Resultados agregados y anónimos de todas las personas que han completado el cuestionario.
            Ningún dato personal está incluido.
          </p>
          <ShareButton
            title="Panorama ciudadano · ¿Cuál es mi candidato? · Colombia 2026"
            text="Mira cómo piensan los colombianos en este cuestionario presidencial ciudadano."
          />
        </div>

        {loading && (
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-sm)",
              color: "var(--color-muted)",
            }}
          >
            Cargando datos…
          </p>
        )}

        {!loading && stats && stats.totalCompleted === 0 && (
          <div
            style={{
              padding: "var(--space-2xl)",
              border: "1px solid var(--color-rule)",
              borderRadius: "var(--radius-md)",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-lg)",
                color: "var(--color-muted)",
                marginBottom: "var(--space-lg)",
              }}
            >
              Todavía no hay resultados suficientes.
            </p>
            <Link
              href="/cuestionario"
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
              }}
            >
              Sé el primero en completarlo →
            </Link>
          </div>
        )}

        {!loading && stats && stats.totalCompleted > 0 && (
          <>
            {/* ── TOTAL COMPLETADAS ── */}
            <div style={{ marginBottom: "var(--space-3xl)" }}>
              <div
                style={{
                  padding: "var(--space-2xl)",
                  border: "2px solid var(--color-ink)",
                  borderRadius: "var(--radius-md)",
                  background: "var(--color-paper-2)",
                  display: "flex",
                  alignItems: "baseline",
                  gap: "var(--space-lg)",
                  flexWrap: "wrap",
                }}
              >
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
                >
                  {stats.totalCompleted.toLocaleString("es-CO")}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-xl)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "var(--color-ink)",
                  }}
                >
                  personas han completado el cuestionario
                </span>
              </div>
            </div>

            {/* ── DISTRIBUCIÓN DE CANDIDATOS ── */}
            <section style={{ marginBottom: "var(--space-3xl)" }}>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  marginBottom: "var(--space-lg)",
                }}
              >
                ¿Con cuál candidato se identificó más la gente?
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                  gap: "var(--space-md)",
                  marginBottom: "var(--space-xl)",
                }}
              >
                {[
                  { label: "Iván Cepeda", count: stats.cepedaWins, percent: stats.cepedaPercent },
                  { label: "A. de la Espriella", count: stats.espriellaWins, percent: stats.espriellaPercent },
                  {
                    label: "Empate",
                    count: stats.ties,
                    percent: stats.totalCompleted > 0 ? Math.round((stats.ties / stats.totalCompleted) * 100) : 0,
                  },
                ].map(({ label, count, percent }) => (
                  <div
                    key={label}
                    style={{
                      padding: "var(--space-lg)",
                      border: "1px solid var(--color-rule)",
                      borderRadius: "var(--radius-md)",
                      background: "var(--color-paper)",
                    }}
                  >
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
                        marginBottom: "var(--space-xs)",
                      }}
                    >
                      {label}
                    </p>
                    <p
                      className="tnum"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--text-xs)",
                        color: "var(--color-muted)",
                        opacity: 0.7,
                      }}
                    >
                      {count.toLocaleString("es-CO")} personas
                    </p>
                  </div>
                ))}
              </div>

              {/* Barra visual de distribución */}
              <div
                style={{
                  display: "flex",
                  height: "12px",
                  borderRadius: "var(--radius-sm)",
                  overflow: "hidden",
                  border: "1px solid var(--color-rule)",
                }}
              >
                <div
                  style={{
                    width: `${stats.cepedaPercent}%`,
                    background: "var(--color-cepeda)",
                    transition: "width 0.6s cubic-bezier(0.65, 0, 0.35, 1)",
                  }}
                  title={`Iván Cepeda: ${stats.cepedaPercent}%`}
                />
                <div
                  style={{
                    width: `${stats.espriellaPercent}%`,
                    background: "var(--color-espriella)",
                    transition: "width 0.6s cubic-bezier(0.65, 0, 0.35, 1)",
                  }}
                  title={`A. de la Espriella: ${stats.espriellaPercent}%`}
                />
                <div
                  style={{
                    flex: 1,
                    background: "var(--color-paper-3)",
                  }}
                  title="Empate"
                />
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "var(--space-lg)",
                  marginTop: "var(--space-sm)",
                  flexWrap: "wrap",
                }}
              >
                {[
                  { label: "Cepeda", color: "var(--color-cepeda)" },
                  { label: "De la Espriella", color: "var(--color-espriella)" },
                  { label: "Empate", color: "var(--color-paper-3)" },
                ].map(({ label, color }) => (
                  <span
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-xs)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xs)",
                      color: "var(--color-muted)",
                    }}
                  >
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "2px",
                        background: color,
                        border: "1px solid var(--color-rule)",
                        display: "inline-block",
                        flexShrink: 0,
                      }}
                    />
                    {label}
                  </span>
                ))}
              </div>
            </section>

            {/* ── AFINIDAD PROMEDIO ── */}
            <section style={{ marginBottom: "var(--space-3xl)" }}>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  marginBottom: "var(--space-lg)",
                }}
              >
                Afinidad promedio por candidato
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "var(--space-md)",
                }}
              >
                {[
                  { label: "Iván Cepeda", value: stats.avgCepedaAffinity },
                  { label: "A. de la Espriella", value: stats.avgEspriellaAffinity },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    style={{
                      padding: "var(--space-lg)",
                      border: "1px solid var(--color-rule)",
                      borderRadius: "var(--radius-md)",
                    }}
                  >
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
                      {value}%
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "var(--text-sm)",
                        color: "var(--color-muted)",
                      }}
                    >
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── AFINIDAD POR ÁREA ── */}
            <section style={{ marginBottom: "var(--space-3xl)" }}>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  marginBottom: "var(--space-lg)",
                }}
              >
                Afinidad promedio por área temática
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-lg)" }}>
                {AREA_ORDER.map((area) => {
                  const areaStat = stats.areaStats.find((a) => a.area === area);
                  if (!areaStat) return null;
                  const cepedaW = Math.round(areaStat.avgCepeda);
                  const espriellaW = Math.round(areaStat.avgEspriella);
                  return (
                    <div key={area}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: "var(--space-xs)",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "var(--text-sm)",
                            color: "var(--color-ink)",
                            fontWeight: 500,
                          }}
                        >
                          {AREA_LABELS[area]}
                        </span>
                        <span
                          className="tnum"
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "var(--text-xs)",
                            color: "var(--color-muted)",
                          }}
                        >
                          IC {cepedaW}% · AE {espriellaW}%
                        </span>
                      </div>
                      {/* Cepeda bar */}
                      <div style={{ marginBottom: "4px" }}>
                        <div
                          style={{
                            height: "8px",
                            background: "var(--color-paper-3)",
                            borderRadius: "var(--radius-sm)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              width: `${cepedaW}%`,
                              background: "var(--color-cepeda)",
                              borderRadius: "var(--radius-sm)",
                              transition: "width 0.5s cubic-bezier(0.65, 0, 0.35, 1)",
                            }}
                          />
                        </div>
                      </div>
                      {/* Espriella bar */}
                      <div>
                        <div
                          style={{
                            height: "8px",
                            background: "var(--color-paper-3)",
                            borderRadius: "var(--radius-sm)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              width: `${espriellaW}%`,
                              background: "var(--color-espriella)",
                              borderRadius: "var(--radius-sm)",
                              transition: "width 0.5s cubic-bezier(0.65, 0, 0.35, 1)",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "var(--space-lg)",
                  marginTop: "var(--space-lg)",
                  flexWrap: "wrap",
                }}
              >
                {[
                  { label: "Iván Cepeda (IC)", color: "var(--color-cepeda)" },
                  { label: "A. de la Espriella (AE)", color: "var(--color-espriella)" },
                ].map(({ label, color }) => (
                  <span
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-xs)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xs)",
                      color: "var(--color-muted)",
                    }}
                  >
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "2px",
                        background: color,
                        display: "inline-block",
                        flexShrink: 0,
                      }}
                    />
                    {label}
                  </span>
                ))}
              </div>
            </section>

            {/* ── NOTA METODOLÓGICA ── */}
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-muted)",
                lineHeight: 1.6,
                marginBottom: "var(--space-3xl)",
                opacity: 0.8,
              }}
            >
              Datos anónimos · sin identificación personal · actualizado en tiempo real ·{" "}
              {stats.totalCompleted.toLocaleString("es-CO")} encuestas completadas
            </p>
          </>
        )}

        {/* ── ACCIONES ── */}
        <div
          style={{
            borderTop: "1px solid var(--color-rule)",
            paddingTop: "var(--space-xl)",
            display: "flex",
            gap: "var(--space-md)",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/cuestionario"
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
            Hacer el cuestionario →
          </Link>
          <Link
            href="/"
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
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  );
}
