"use client";

import { useState } from "react";

interface Props {
  url?: string;
  title?: string;
  text?: string;
  variant?: "primary" | "secondary";
}

export default function ShareButton({
  url,
  title = "¿Cuál es mi candidato? · Colombia 2026",
  text = "Descubre cuál es tu candidato presidencial con este cuestionario ciudadano neutral.",
  variant = "secondary",
}: Props) {
  const [label, setLabel] = useState("Compartir");

  async function handleShare() {
    const shareUrl = url ?? window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
      } catch {
        // cancelled by user — do nothing
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch {
        const el = document.createElement("textarea");
        el.value = shareUrl;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setLabel("¡Enlace copiado!");
      setTimeout(() => setLabel("Compartir"), 2200);
    }
  }

  const isPrimary = variant === "primary";

  return (
    <button
      onClick={handleShare}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-xs)",
        padding: "var(--space-sm) var(--space-lg)",
        border: isPrimary ? "2px solid var(--color-ink)" : "1px solid var(--color-ink)",
        borderRadius: "var(--radius-sm)",
        background: isPrimary ? "var(--color-ink)" : "transparent",
        color: isPrimary ? "var(--color-paper)" : "var(--color-ink)",
        fontFamily: "var(--font-body)",
        fontSize: "var(--text-sm)",
        fontWeight: isPrimary ? 500 : 400,
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: `background-color var(--dur-short) var(--ease-out)`,
        letterSpacing: "0.01em",
      }}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
      {label}
    </button>
  );
}
