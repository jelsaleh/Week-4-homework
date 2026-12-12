import type { NextConfig } from "next";

// Security response headers — the browser "safety instructions" the Week 6 PenTest
// found missing. Applied to every route. See security/pentest-report.md findings
// F1 (CSP), F2 (clickjacking), F3 (hardening headers).
const securityHeaders = [
  {
    // F1 — Content-Security-Policy: only load scripts/styles/data from approved
    // places, which sharply limits what any injected script (XSS) could do.
    // NOTE: 'unsafe-inline'/'unsafe-eval' are a pragmatic baseline for Next.js +
    // MUI; a nonce-based CSP (dropping unsafe-inline for scripts) is the hardening
    // follow-up tracked in the report.
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
  // F2 — Clickjacking: refuse to be displayed inside anyone else's <iframe>.
  { key: "X-Frame-Options", value: "DENY" },
  // F3 — Stop the browser guessing (sniffing) a response's content type.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // F3 — Don't leak the full URL to other sites via the Referer header.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // F3 — Turn off powerful browser features the app doesn't use.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
