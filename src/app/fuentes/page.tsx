import { prisma } from "@/lib/prisma";
import Nav from "@/components/Nav";
import { AREA_LABELS } from "@/types";
import type { Area } from "@/types";

export default async function FuentesPage() {
  const sources = await prisma.source.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-paper)" }}>
      <Nav />
      <main style={{ maxWidth: "48rem", marginInline: "auto", padding: "var(--space-3xl) var(--space-xl) var(--space-4xl)" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: "var(--space-md)" }}>
          Transparencia documental
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-display-s)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1, color: "var(--color-ink)", marginBottom: "var(--space-lg)" }}>
          Fuentes
        </h1>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--color-ink-2)", lineHeight: 1.7, maxWidth: "60ch", marginBottom: "var(--space-3xl)" }}>
          Las posiciones de los candidatos se construyeron a partir de las siguientes fuentes documentales públicas y verificables.
        </p>

        {sources.length === 0 && (
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--color-muted)", lineHeight: 1.7 }}>
            Las fuentes documentales se publicarán próximamente.
          </p>
        )}

        <div className="flex flex-col gap-lg">
          {sources.map((source) => (
            <article
              key={source.id}
              style={{
                border: "1px solid var(--color-rule)",
                borderRadius: "var(--radius-md)",
                padding: "var(--space-lg)",
                background: "var(--color-paper)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "var(--space-md)", flexWrap: "wrap", marginBottom: "var(--space-xs)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-md)", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--color-ink)", lineHeight: 1.3 }}>
                  {source.title}
                </h2>
                {source.area && (
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-muted)", whiteSpace: "nowrap", border: "1px solid var(--color-rule)", padding: "2px var(--space-xs)", borderRadius: "var(--radius-sm)" }}>
                    {AREA_LABELS[source.area as Area]}
                  </span>
                )}
              </div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-ink-2)", lineHeight: 1.6, marginBottom: source.url ? "var(--space-sm)" : 0 }}>
                {source.description}
              </p>
              {source.url && (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-accent)", textDecoration: "underline", wordBreak: "break-all" }}
                >
                  {source.url} ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
