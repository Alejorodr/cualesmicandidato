"use client";

import { useEffect, useState } from "react";
import type { PublicStats } from "@/types";

export default function PanoramaStats() {
  const [stats, setStats] = useState<PublicStats | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => setStats(d.stats))
      .catch(() => null);
  }, []);

  if (!stats || stats.totalCompleted === 0) return null;

  return (
    <section
      aria-labelledby="panorama-heading"
      style={{
        borderTop: "1px solid var(--color-rule)",
        borderBottom: "1px solid var(--color-rule)",
        padding: "var(--space-2xl) var(--space-xl)",
        maxWidth: "52rem",
        marginInline: "auto",
        marginBottom: "var(--space-2xl)",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-xs)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--color-accent)",
          marginBottom: "var(--space-md)",
        }}
      >
        Panorama ciudadano · en tiempo real
      </p>
      <h2
        id="panorama-heading"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-xl)",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "var(--color-ink)",
          marginBottom: "var(--space-xl)",
        }}
      >
        ¿Qué piensan los colombianos?
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "var(--space-lg)",
        }}
      >
        {/* Total */}
        <div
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
            {stats.totalCompleted.toLocaleString("es-CO")}
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
            personas han completado el cuestionario
          </p>
        </div>

        {/* Cepeda avg */}
        <div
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
            {stats.avgCepedaAffinity}%
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
            afinidad promedio con Iván Cepeda
          </p>
        </div>

        {/* Espriella avg */}
        <div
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
            {stats.avgEspriellaAffinity}%
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
            afinidad promedio con A. de la Espriella
          </p>
        </div>

        {/* Winner distribution */}
        <div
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
            {Math.round((stats.cepedaWins / stats.totalCompleted) * 100)}%
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
            mayor afinidad con Cepeda
          </p>
        </div>
      </div>

      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-xs)",
          color: "var(--color-muted)",
          marginTop: "var(--space-lg)",
          opacity: 0.7,
        }}
      >
        Datos anónimos · sin identificación personal · actualizado en tiempo real
      </p>
    </section>
  );
}
