"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { QuestionData, OptionData, Direction } from "@/types";
import { AREA_LABELS } from "@/types";

interface Props {
  question: QuestionData;
  questionIndex: number;
  total: number;
  onAnswer: (option: OptionData) => void;
  onBack: () => void;
  canGoBack: boolean;
  selectedOptionId?: string;
  isAnimating: boolean;
  exitDirection: Direction | null;
}

const AREA_CLASSES: Record<string, string> = {
  economia: "area-economia",
  salud: "area-salud",
  educacion: "area-educacion",
  seguridad: "area-seguridad",
  estado: "area-estado",
  ambiente_campo: "area-ambiente_campo",
  cierre: "area-cierre",
};

const exitVariants = {
  left:  { x: -480, opacity: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } },
  right: { x:  480, opacity: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } },
  down:  { y:  200, opacity: 0, transition: { duration: 0.38, ease: [0.7, 0, 0.84, 0] } },
};

export default function QuestionCard({
  question, questionIndex, total, onAnswer, onBack, canGoBack, selectedOptionId, isAnimating, exitDirection,
}: Props) {
  const progress = ((questionIndex + 1) / total) * 100;

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={question.id}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } }}
        exit={exitDirection ? exitVariants[exitDirection] : { opacity: 0 }}
        className="relative w-full max-w-xl mx-auto"
        style={{ willChange: "transform, opacity" }}
        aria-live="polite"
      >
        {/* Area badge */}
        <div className="flex items-center gap-xs mb-lg">
          <span
            className={`inline-block px-sm py-2xs rounded-sm text-xs font-mono font-medium tracking-wider uppercase ${AREA_CLASSES[question.area]}`}
            style={{ color: "var(--color-ink)", fontSize: "var(--text-xs)" }}
          >
            {AREA_LABELS[question.area]}
          </span>
          <span
            className="ml-auto font-mono text-xs"
            style={{ color: "var(--color-muted)", fontSize: "var(--text-xs)" }}
          >
            {questionIndex + 1} / {total}
          </span>
        </div>

        {/* Progress bar */}
        <div
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label={`Pregunta ${questionIndex + 1} de ${total}`}
          className="w-full rounded-full mb-xl overflow-hidden"
          style={{ height: "3px", background: "var(--color-rule)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: "var(--color-accent)" }}
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>

        {/* Question text */}
        <h2
          className="mb-xl"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.2rem, 3vw + 0.5rem, 1.7rem)",
            fontWeight: 600,
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
          }}
        >
          {question.text}
        </h2>

        {/* Options */}
        <div className="flex flex-col gap-sm" role="group" aria-label="Opciones de respuesta">
          {question.options.map((option) => (
            <button
              key={option.id}
              onClick={() => !isAnimating && onAnswer(option)}
              disabled={isAnimating}
              className="w-full text-left rounded-md px-lg py-md transition-colors"
              style={{
                border: option.id === selectedOptionId
                  ? `2px solid var(--color-accent)`
                  : `1px solid var(--color-rule)`,
                background: option.id === selectedOptionId
                  ? "var(--color-paper-3)"
                  : option.isNeutral
                  ? "var(--color-paper-2)"
                  : "var(--color-paper)",
                color: "var(--color-ink)",
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-base)",
                lineHeight: 1.5,
                cursor: isAnimating ? "not-allowed" : "pointer",
                opacity: isAnimating ? 0.6 : 1,
                transition: `background-color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out)`,
              }}
              onMouseEnter={(e) => {
                if (!isAnimating) {
                  (e.currentTarget as HTMLButtonElement).style.background = "var(--color-paper-3)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-accent)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  option.id === selectedOptionId
                    ? "var(--color-paper-3)"
                    : option.isNeutral
                    ? "var(--color-paper-2)"
                    : "var(--color-paper)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  option.id === selectedOptionId ? "var(--color-accent)" : "var(--color-rule)";
              }}
            >
              {option.text}
            </button>
          ))}
        </div>

        {/* Context note */}
        {question.context && (
          <div
            style={{
              marginTop: "var(--space-xl)",
              padding: "var(--space-md) var(--space-lg)",
              borderLeft: "3px solid var(--color-accent)",
              background: "var(--color-paper-2)",
              borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--color-accent)",
                marginBottom: "var(--space-2xs)",
              }}
            >
              Contexto imparcial
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--color-ink-2)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {question.context}
            </p>
          </div>
        )}

        {/* Back button */}
        <div className="mt-lg">
          <button
            onClick={onBack}
            disabled={isAnimating || !canGoBack}
            style={{
              background: "transparent",
              border: `1px solid ${canGoBack ? "var(--color-rule)" : "transparent"}`,
              color: canGoBack ? "var(--color-ink-2)" : "transparent",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
              cursor: canGoBack && !isAnimating ? "pointer" : "default",
              padding: "var(--space-xs) var(--space-md)",
              borderRadius: "var(--radius-sm)",
              display: "inline-flex",
              alignItems: "center",
              gap: "var(--space-xs)",
              transition: `background-color var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out)`,
              userSelect: "none",
            }}
            onMouseEnter={(e) => {
              if (canGoBack && !isAnimating) {
                (e.currentTarget as HTMLButtonElement).style.background = "var(--color-paper-3)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-ink)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = canGoBack ? "var(--color-ink-2)" : "transparent";
            }}
            aria-label="Volver a la pregunta anterior"
          >
            ← Pregunta anterior
          </button>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}
