"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import QuestionCard from "@/components/QuestionCard";
import type { QuestionData, OptionData, Direction } from "@/types";

interface SessionState {
  sessionId: string;
  questions: QuestionData[];
}

type AnswerMap = Record<string, { optionId: string; direction: Direction }>;

export default function CuestionarioPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionState | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [exitDirection, setExitDirection] = useState<Direction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/survey/session", { method: "POST" });
        if (!res.ok) throw new Error("No se pudo iniciar la sesión");
        const data = await res.json();
        setSession({ sessionId: data.sessionId, questions: data.questions });
      } catch (e) {
        setError("Error al cargar el cuestionario. Por favor, recarga la página.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleAnswer = useCallback(
    async (option: OptionData) => {
      if (!session || isAnimating) return;
      const question = session.questions[currentIndex];

      setExitDirection(option.direction);
      setIsAnimating(true);

      // Run animation and response save in parallel.
      // We wait for BOTH so no answer is silently lost if the network is slow.
      const savePromise = fetch("/api/survey/response", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.sessionId,
          questionId: question.id,
          optionId: option.id,
        }),
      }).then((res) => { if (!res.ok) throw new Error("save_failed"); });

      const [saveResult] = await Promise.allSettled([
        savePromise,
        new Promise<void>((r) => setTimeout(r, 450)),
      ]);

      if (saveResult.status === "rejected") {
        setError("Error al guardar la respuesta. Por favor, intenta de nuevo.");
        setIsAnimating(false);
        setExitDirection(null);
        return;
      }

      setAnswers((prev) => ({
        ...prev,
        [question.id]: { optionId: option.id, direction: option.direction },
      }));

      const isLast = currentIndex === session.questions.length - 1;
      if (isLast) {
        setCompleting(true);
        try {
          const res = await fetch("/api/survey/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId: session.sessionId }),
          });
          if (!res.ok) throw new Error("complete_failed");
          router.push(`/resultado/${session.sessionId}`);
        } catch {
          setError("Error al guardar los resultados. Por favor, intenta de nuevo.");
          setCompleting(false);
          setIsAnimating(false);
        }
      } else {
        setCurrentIndex((i) => i + 1);
        setExitDirection(null);
        setIsAnimating(false);
      }
    },
    [session, currentIndex, isAnimating, router]
  );

  const handleBack = useCallback(() => {
    if (currentIndex === 0 || isAnimating) return;
    setCurrentIndex((i) => i - 1);
  }, [currentIndex, isAnimating]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--color-paper)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-sm)",
            color: "var(--color-muted)",
          }}
        >
          Cargando cuestionario…
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--color-paper)",
          padding: "var(--space-xl)",
          textAlign: "center",
          gap: "var(--space-lg)",
        }}
      >
        <p style={{ fontFamily: "var(--font-body)", color: "var(--color-error)" }}>{error}</p>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: "var(--space-sm) var(--space-lg)",
            border: "1px solid var(--color-ink)",
            background: "transparent",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-sm)",
            cursor: "pointer",
            borderRadius: "var(--radius-sm)",
          }}
        >
          Recargar
        </button>
      </div>
    );
  }

  if (!session) return null;

  if (completing) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--color-paper)",
          gap: "var(--space-lg)",
        }}
      >
        <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--color-ink)" }}>
          Descubriendo tu candidato…
        </p>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
          Procesando {Object.keys(answers).length} respuestas
        </p>
      </div>
    );
  }

  const question = session.questions[currentIndex];

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "var(--color-paper)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid var(--color-rule)",
          padding: "var(--space-md) var(--space-xl)",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          position: "sticky",
          top: 0,
          background: "var(--color-paper)",
          zIndex: "var(--z-sticky)",
        }}
      >
        {/* ← Inicio */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--space-xs)",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-sm)",
            color: "var(--color-muted)",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-ink)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-muted)")}
        >
          ← Inicio
        </Link>

        {/* Wordmark — center */}
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-md)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
            textAlign: "center",
          }}
        >
          ¿Cuál es mi candidato?
        </span>

        {/* Counter — right */}
        <span
          className="tnum"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--color-muted)",
            textAlign: "right",
          }}
        >
          {currentIndex + 1} / {session.questions.length}
        </span>
      </div>

      {/* Progress bar strip */}
      <div
        style={{
          height: "4px",
          background: "var(--color-paper-3)",
          position: "sticky",
          top: "57px",
          zIndex: "var(--z-sticky)",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "var(--color-accent)",
            width: `${((currentIndex + 1) / session.questions.length) * 100}%`,
            transition: "width 0.3s cubic-bezier(0.65, 0, 0.35, 1)",
          }}
        />
      </div>

      {/* Card container */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "var(--space-xl) var(--space-lg)",
          overflow: "hidden",
        }}
      >
        <div style={{ width: "100%", maxWidth: "36rem" }}>
          <QuestionCard
            question={question}
            questionIndex={currentIndex}
            total={session.questions.length}
            onAnswer={handleAnswer}
            onBack={handleBack}
            canGoBack={currentIndex > 0}
            selectedOptionId={answers[question.id]?.optionId}
            isAnimating={isAnimating}
            exitDirection={exitDirection}
          />
        </div>
      </div>

      {/* Direction hint — no scores shown */}
      <div
        style={{
          borderTop: "1px solid var(--color-rule)",
          padding: "var(--space-sm) var(--space-xl)",
          display: "flex",
          justifyContent: "center",
          gap: "var(--space-2xl)",
        }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-rule)" }}>
          ← ·
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-muted)", textAlign: "center" }}>
          Las tarjetas se deslizan según tu respuesta
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-rule)" }}>
          · →
        </span>
      </div>
    </div>
  );
}
