import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "¿Cuál es mi candidato? · Colombia 2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Colour constants (converted from tokens.css oklch values)
const PAPER   = "#F5F0E8";
const INK     = "#2C2418";
const INK2    = "#4A3F38";
const ACCENT  = "#C07B14";
const MUTED   = "#7A6F68";
const RULE    = "#D5CEC5";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: PAPER,
          display: "flex",
          flexDirection: "column",
          padding: "56px 80px 48px 88px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left amber accent bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 8,
            background: ACCENT,
          }}
        />

        {/* Kicker */}
        <div
          style={{
            display: "flex",
            fontFamily: "monospace",
            fontSize: 14,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: ACCENT,
            marginBottom: 36,
          }}
        >
          Elecciones Presidenciales · Colombia 2026
        </div>

        {/* Body row */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            flex: 1,
          }}
        >
          {/* Left: headline + description */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              marginRight: 60,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.05,
                color: INK,
                letterSpacing: "-0.03em",
                fontFamily: "serif",
                marginBottom: 28,
              }}
            >
              <span style={{ display: "flex" }}>¿Cuál es mi</span>
              <span style={{ display: "flex" }}>candidato?</span>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 22,
                color: INK2,
                lineHeight: 1.55,
                maxWidth: 540,
              }}
            >
              Responde 30 preguntas ciudadanas y descubre tu afinidad
              programática con los candidatos presidenciales 2026.
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 24,
                gap: 20,
              }}
            >
              {["Iván Cepeda", "Abelardo de la Espriella"].map((name) => (
                <div
                  key={name}
                  style={{
                    display: "flex",
                    padding: "6px 16px",
                    border: `1.5px solid ${RULE}`,
                    borderRadius: 4,
                    fontFamily: "monospace",
                    fontSize: 14,
                    color: MUTED,
                  }}
                >
                  {name}
                </div>
              ))}
            </div>
          </div>

          {/* Right: big stat */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              paddingTop: 4,
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "monospace",
                fontSize: 128,
                fontWeight: 500,
                color: INK,
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              30
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "monospace",
                fontSize: 16,
                color: MUTED,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                marginTop: 6,
              }}
            >
              preguntas
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "monospace",
                fontSize: 16,
                color: MUTED,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              ciudadanas
            </div>
          </div>
        </div>

        {/* Bottom separator */}
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 1,
            background: RULE,
            marginTop: 32,
            marginBottom: 20,
          }}
        />

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 14,
              color: MUTED,
              letterSpacing: "0.04em",
            }}
          >
            Gratis · Anónimo · Sin datos personales · 7 áreas temáticas
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 13,
              color: ACCENT,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Herramienta ciudadana neutral
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
