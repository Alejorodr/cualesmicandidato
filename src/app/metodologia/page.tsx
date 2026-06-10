import Nav from "@/components/Nav";
import Link from "next/link";

export default function MetodologiaPage() {
  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-paper)" }}>
      <Nav />
      <main
        style={{
          maxWidth: "48rem",
          marginInline: "auto",
          padding: "var(--space-3xl) var(--space-xl) var(--space-4xl)",
        }}
      >
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: "var(--space-md)" }}>
          Transparencia metodológica
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-display-s)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1, color: "var(--color-ink)", marginBottom: "var(--space-2xl)" }}>
          Metodología
        </h1>

        {[
          {
            heading: "Principio de neutralidad",
            body: "Esta herramienta no promueve ni recomienda a ningún candidato. Su objetivo es exclusivamente ciudadano: facilitar la comparación entre las posiciones de los candidatos y las del usuario, de manera transparente y verificable.",
          },
          {
            heading: "Selección de preguntas",
            body: "Las 30 preguntas cubren 7 áreas temáticas: economía, salud, educación, seguridad, Estado, ambiente y campo, y prioridades personales. Fueron diseñadas para reflejar debates reales de política pública colombiana en el contexto de las elecciones presidenciales de 2026.",
          },
          {
            heading: "Sistema de puntuación",
            body: "Cada opción de respuesta tiene puntajes asignados para ambos candidatos en una escala de -1 a 2: 2 (cumple directamente con la posición del candidato), 1 (cumple parcialmente), 0 (neutral o sin información suficiente), -1 (dirección contraria). Solo los puntajes positivos suman al total de afinidad.",
          },
          {
            heading: "Cálculo de afinidad",
            body: "La afinidad porcentual se calcula dividiendo el puntaje acumulado de cada candidato entre el máximo posible (todas las preguntas respondidas con el mayor puntaje disponible). El resultado es un porcentaje que indica qué tan cercanas son las respuestas del usuario a la posición documentada de cada candidato.",
          },
          {
            heading: "Nivel de cumplimiento por área",
            body: "Para cada área temática se calcula el porcentaje de afinidad: ≥70% es 'cumplimiento alto', 35%-69% es 'cumplimiento parcial', <35% es 'cumplimiento bajo'. Si el usuario seleccionó 'No tengo una posición clara' en todas las preguntas del área, el nivel es 'sin información suficiente'.",
          },
          {
            heading: "Anonimato y datos personales",
            body: "No se recopilan datos personales. Cada cuestionario genera una sesión anónima identificada por un ID aleatorio. No se piden nombres, correos, cedulas ni ningún otro dato de identificación personal.",
          },
          {
            heading: "Fuentes de las posiciones de candidatos",
            body: "Las posiciones asignadas a cada candidato se basan en declaraciones públicas documentadas, votaciones en el Congreso, programas de gobierno presentados, entrevistas en medios de comunicación y posiciones expresadas en debates. Las fuentes específicas están disponibles en la sección de fuentes.",
          },
          {
            heading: "Limitaciones",
            body: "Esta herramienta es una aproximación simplificada a realidades políticas complejas. Los candidatos pueden matizar, cambiar o ampliar sus posiciones durante la campaña. Una alta afinidad no implica endorsement, y una baja afinidad no implica rechazo absoluto. Úsela como punto de partida para investigar más, no como única referencia.",
          },
        ].map(({ heading, body }) => (
          <section key={heading} style={{ marginBottom: "var(--space-2xl)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--color-ink)", marginBottom: "var(--space-sm)" }}>
              {heading}
            </h2>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--color-ink-2)", lineHeight: 1.7, maxWidth: "60ch" }}>
              {body}
            </p>
          </section>
        ))}

        <div style={{ borderTop: "1px solid var(--color-rule)", paddingTop: "var(--space-xl)" }}>
          <Link href="/fuentes" style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-accent)", textDecoration: "underline" }}>
            Ver fuentes documentales →
          </Link>
        </div>
      </main>
    </div>
  );
}
