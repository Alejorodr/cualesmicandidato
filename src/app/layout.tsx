import type { Metadata, Viewport } from "next";
import "./globals.css";

// Update SITE_URL with your real domain before deploying
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cualesmicandidato.co";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2C2418",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "¿Cuál es mi candidato? · Colombia 2026",
    template: "%s · ¿Cuál es mi candidato?",
  },
  description:
    "Descubre cuál es tu candidato presidencial en las elecciones Colombia 2026. Responde 30 preguntas ciudadanas y compara tus posiciones con Iván Cepeda y Abelardo de la Espriella. Gratis, anónimo y sin partidismos.",
  keywords: [
    "elecciones Colombia 2026",
    "candidatos presidenciales Colombia",
    "cuál es mi candidato",
    "Iván Cepeda",
    "Abelardo de la Espriella",
    "segunda vuelta 2026",
    "votaciones Colombia",
    "test político",
    "afinidad programática",
    "cuestionario electoral",
  ],
  authors: [{ name: "Herramienta ciudadana neutral" }],
  creator: "DogByte",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: "¿Cuál es mi candidato? · Colombia 2026",
    title: "¿Cuál es mi candidato? · Colombia 2026",
    description:
      "Responde 30 preguntas ciudadanas y descubre tu afinidad con los candidatos presidenciales. Gratis, anónimo y sin datos personales.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "¿Cuál es mi candidato? · Colombia 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "¿Cuál es mi candidato? · Colombia 2026",
    description:
      "Responde 30 preguntas ciudadanas y descubre tu afinidad con los candidatos presidenciales. Gratis y anónimo.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
