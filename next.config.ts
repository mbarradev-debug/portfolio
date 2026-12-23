import type { NextConfig } from "next";
import { CV_FILES, LEGACY_CV_PATH } from "./content/shared";

const isDev = process.env.NODE_ENV === "development";

/**
 * Vercel serves every deployment over HTTPS. Elsewhere (next dev / next start
 * on http://localhost) upgrade-insecure-requests must be left out: Safari,
 * unlike Chrome, applies it to localhost and rewrites every /_next asset to
 * https://localhost, so the page loads without JS or CSS.
 */
const servedOverHttps = process.env.VERCEL === "1";

/**
 * vercel.live is the comments toolbar that Vercel injects in preview
 * deployments only, so production doesn't allow any of its domains.
 */
const isPreview = process.env.VERCEL_ENV === "preview";
const onPreview = (sources: string) => (isPreview ? ` ${sources}` : "");

/**
 * Content Security Policy without nonces: nonces would force every page to
 * render per request, and the site is fully static. 'unsafe-inline' covers
 * Next's inline bootstrap scripts, the next-themes script and Emotion's
 * inline <style> tags.
 * Vercel Analytics and Speed Insights load from /_vercel/* in production
 * ('self'); in development they load debug scripts from va.vercel-scripts.com.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${onPreview("https://vercel.live")}${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data:${onPreview("https://vercel.live https://vercel.com")}`,
  `font-src 'self'${onPreview("https://vercel.live https://assets.vercel.com")}`,
  `connect-src 'self'${onPreview("https://vercel.live wss://ws-us3.pusher.com")}`,
  isPreview ? "frame-src https://vercel.live" : "frame-src 'none'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(servedOverHttps ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Tree-shake Chakra's barrel exports.
    optimizePackageImports: ["@chakra-ui/react"],
  },
  async redirects() {
    // Keeps links to the old CV file name working (308, cached by browsers and search engines).
    return [{ source: LEGACY_CV_PATH, destination: CV_FILES.es, permanent: true }];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
