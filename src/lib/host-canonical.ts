/**
 * Forces production traffic onto {@link DSA_CANONICAL_HOST} over HTTPS.
 * Collapses apex / http variants so Google sees a single indexable URL.
 */
import {
  DSA_APEX_HOST,
  DSA_CANONICAL_HOST,
  DSA_SITE_ORIGIN,
} from "@/constants/seo";

/**
 * Returns a permanent-redirect Location for non-canonical hosts / http,
 * or `null` when the request is already on https://www.dsa.rip.
 */
export function canonicalHostRedirectUrl(requestUrl: string): string | null {
  if (requestUrl.length === 0) return null;

  let url: URL;
  try {
    url = new URL(requestUrl);
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase();
  const isLocal =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local");
  if (isLocal) return null;

  // Preview / non-production hosts (Vercel/Cloudflare) keep their own hostname.
  const isProductionHost = host === DSA_CANONICAL_HOST || host === DSA_APEX_HOST;
  if (!isProductionHost) return null;

  const needsHostFix = host !== DSA_CANONICAL_HOST;
  const needsHttps = url.protocol !== "https:";
  if (!needsHostFix && !needsHttps) return null;

  const dest = new URL(url.pathname + url.search + url.hash, DSA_SITE_ORIGIN);
  return dest.toString();
}

/** 308 permanent redirect to the canonical www HTTPS URL. */
export function canonicalHostRedirectResponse(requestUrl: string): Response | null {
  const location = canonicalHostRedirectUrl(requestUrl);
  if (location === null || location.length === 0) return null;
  return Response.redirect(location, 308);
}
