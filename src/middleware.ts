import { NextRequest, NextResponse } from "next/server";

// Rate limits per route prefix: { max requests allowed, rolling window in ms }
const RATE_LIMITS: Array<[string, { limit: number; windowMs: number }]> = [
  ["/api/survey/session",  { limit: 6,   windowMs: 15 * 60_000 }], // 6 new surveys per 15 min
  ["/api/survey/response", { limit: 120, windowMs:      60_000 }], // 120 saves per min
  ["/api/survey/complete", { limit: 6,   windowMs: 15 * 60_000 }], // 6 completions per 15 min
  ["/api/survey/result",   { limit: 30,  windowMs:      60_000 }], // 30 reads per min
  ["/api/stats",           { limit: 30,  windowMs:      60_000 }], // 30 stats reads per min
];

// In-memory sliding-window store: "ip:prefix" → sorted timestamps
// Note: per-instance only — use Redis/Upstash for multi-instance deployments
const store = new Map<string, number[]>();

// Prefer x-real-ip (set by trusted reverse proxies like Vercel/Nginx) over
// x-forwarded-for, which can be spoofed by clients when no proxy sanitizes it.
function clientIp(req: NextRequest): string {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}

function isAllowed(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const hits = (store.get(key) ?? []).filter((t) => t > now - windowMs);
  if (hits.length >= limit) return false;
  hits.push(now);
  store.set(key, hits);
  // Prevent unbounded memory growth
  if (store.size > 20_000) {
    for (const [k, ts] of store.entries()) {
      if (ts.every((t) => t < now - windowMs)) store.delete(k);
    }
  }
  return true;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // API rate limiting
  if (pathname.startsWith("/api/")) {
    const ip = clientIp(req);
    for (const [prefix, cfg] of RATE_LIMITS) {
      if (pathname.startsWith(prefix)) {
        if (!isAllowed(`${ip}:${prefix}`, cfg.limit, cfg.windowMs)) {
          return new NextResponse(
            JSON.stringify({ error: "Demasiadas solicitudes. Intenta de nuevo en un momento." }),
            {
              status: 429,
              headers: {
                "Content-Type": "application/json",
                "Retry-After": String(Math.ceil(cfg.windowMs / 1000)),
              },
            }
          );
        }
        break;
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  // Middleware only needs to run on API routes (rate limiting)
  matcher: ["/api/:path*"],
};
