"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <header
      style={{
        borderBottom: "2px solid var(--color-ink)",
        background: "var(--color-paper)",
        position: "sticky",
        top: 0,
        zIndex: "var(--z-sticky)",
      }}
    >
      {/* Kicker line */}
      <div
        style={{
          borderBottom: "1px solid var(--color-rule)",
          padding: "var(--space-2xs) var(--space-xl)",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-muted)",
          }}
        >
          Descubre tu candidato presidencial · Colombia 2026
        </span>
      </div>

      {/* Masthead */}
      <div
        style={{
          padding: "var(--space-md) var(--space-xl)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-lg)",
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "var(--text-xl)",
            letterSpacing: "-0.03em",
            color: "var(--color-ink)",
            textDecoration: "none",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          ¿Cuál es mi candidato?
        </Link>

        <nav aria-label="Navegación principal">
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              gap: "var(--space-lg)",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            {[
              { href: "/cuestionario", label: "Comenzar" },
              { href: "/metodologia", label: "Metodología" },
              { href: "/fuentes", label: "Fuentes" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)",
                    color: "var(--color-ink-2)",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    transition: `color var(--dur-micro) var(--ease-out)`,
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-accent)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-ink-2)")}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
