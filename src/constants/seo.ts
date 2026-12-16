/**
 * Site-wide SEO / AEO / GEO signals for dsa.rip.
 * Keep absolute URLs and SERP copy here - do not hardcode them in route JSX.
 */

import {
  CREATOR_DISPLAY_NAME,
  CREATOR_PORTFOLIO_URL,
  CREATOR_TWITTER_HANDLE,
  CREATOR_TWITTER_URL,
  DSA_LEETCODE_LINKS_PITCH,
  DSA_LEETCODE_LINKS_PITCH_SHORT,
  DSA_PRODUCT_DISPLAY_NAME,
} from "@/constants/creator";
import { SHEET, TOTAL, TOTAL_BY_DIFF } from "@/data/sheet";

/** Canonical production origin (no trailing slash). Prefer www - apex redirects here. */
export const DSA_SITE_ORIGIN = "https://www.dsa.rip";

/** Canonical hostname (`www`). Apex `dsa.rip` must 308 here. */
export const DSA_CANONICAL_HOST = "www.dsa.rip";

/** Bare apex hostname that redirects permanently to {@link DSA_CANONICAL_HOST}. */
export const DSA_APEX_HOST = "dsa.rip";

/** Home / app path. */
export const DSA_SITE_PATH = "/";

/** Absolute canonical URL for the tracker home page. */
export const DSA_CANONICAL_URL = `${DSA_SITE_ORIGIN}${DSA_SITE_PATH}`;

/**
 * Social share card under `public/og-twitter.jpg`.
 * JPEG ~1200×630 under 300KB - WhatsApp/Twitter reject oversized PNGs and some redirect chains.
 */
export const DSA_OG_IMAGE_PATH = "/og-twitter.jpg";

export const DSA_OG_IMAGE_URL = `${DSA_SITE_ORIGIN}${DSA_OG_IMAGE_PATH}`;

/** OG image pixel size for `og:image:width` / `og:image:height`. */
export const DSA_OG_IMAGE_WIDTH = 1200;

export const DSA_OG_IMAGE_HEIGHT = 630;

/** Short alt text for social preview images. */
export const DSA_OG_IMAGE_ALT = `${DSA_PRODUCT_DISPLAY_NAME} - Free A2Z DSA sheet with LeetCode, GFG, and TUF links in the grid`;

/**
 * Open Graph primary locale - India drives essentially all GSC clicks.
 * Use underscore form required by the `og:locale` property.
 */
export const DSA_OG_LOCALE = "en_IN";

/** Secondary OG locale for US/global English. */
export const DSA_OG_LOCALE_ALTERNATE = "en_US";

/** BCP 47 language tag for HTML / JSON-LD / PWA (India English). */
export const DSA_CONTENT_LANGUAGE = "en-IN";

/**
 * Primary SERP title (~50–60 chars). Exact-match lead for top GSC queries
 * (`a2z dsa sheet`, `atoz dsa sheet`); free + LeetCode for CTR at pos ~8–10.
 */
export const DSA_SEO_TITLE =
  "A2Z DSA Sheet (AtoZ) with LeetCode Links | Free Tracker | dsa.rip";

/** Fallback / root title when a child route does not override. */
export const DSA_SEO_TITLE_SHORT =
  "A2Z DSA Sheet with LeetCode Links | dsa.rip";

/**
 * Meta description (~150–160 chars). Front-loads A2Z/AtoZ + free tracker;
 * kept short enough for mobile SERP truncation.
 */
export const DSA_SEO_DESCRIPTION = `Free A2Z DSA sheet (AtoZ) tracker with public LeetCode, GFG & TUF links. Mark solved, revise & notes across ${TOTAL} problems - no account.`;

/** Open Graph description (can be slightly shorter / punchier). */
export const DSA_OG_DESCRIPTION = `Free A2Z / AtoZ DSA sheet tracker. LeetCode, GFG & TUF links in the grid - mark solved, revise, take notes locally.`;

/** Comma-separated keywords meta (weak signal; still useful for Bing / some crawlers). */
export const DSA_SEO_KEYWORDS = [
  "a2z dsa sheet",
  "atoz dsa sheet",
  "a2zdsa",
  "a2z sheet",
  "dsa a2z",
  "a2z dsa",
  "A2Z DSA sheet LeetCode links",
  "Striver A2Z sheet with LeetCode links",
  "Striver A2Z",
  "free A2Z DSA sheet tracker",
  "DSA tracker India",
  "coding interview prep",
  "LeetCode tracker",
  "dsa.rip",
].join(", ");

/** Theme color for browser chrome (matches light brand surface). */
export const DSA_THEME_COLOR = "#f5f0e8";

/** Application name for PWA / install prompts. */
export const DSA_APP_NAME = DSA_PRODUCT_DISPLAY_NAME;

/** One-line app summary for web manifest / PWA install prompts. */
export const DSA_APP_SHORT_DESCRIPTION =
  "Free A2Z DSA sheet (AtoZ) tracker with public LeetCode links - solved, revision, notes.";

/**
 * FAQ pairs for FAQPage JSON-LD and on-page AEO content.
 * Phrased to match top GSC query language (A2Z / AtoZ / Striver + LeetCode links).
 */
export const DSA_SEO_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: "What is the A2Z DSA sheet?",
    answer: `The A2Z DSA sheet is a structured Striver roadmap of data-structures and algorithms problems for coding interview prep. ${DSA_PRODUCT_DISPLAY_NAME} hosts that sheet as a free tracker with ${TOTAL} problems and open practice links.`,
  },
  {
    question: "Is AtoZ DSA sheet the same as A2Z DSA sheet?",
    answer:
      "Yes. AtoZ, A2Z, and A2ZDSA are common spellings for the same Striver A-to-Z DSA sheet. On dsa.rip they all refer to the same free tracker.",
  },
  {
    question: "Where can I find Striver A2Z sheet with LeetCode links?",
    answer: `${DSA_PRODUCT_DISPLAY_NAME} is built for that. ${DSA_LEETCODE_LINKS_PITCH} Open a problem row and jump to LeetCode (plus GFG/TUF when available) without digging through hidden UI.`,
  },
  {
    question: "What is dsa.rip?",
    answer: `${DSA_PRODUCT_DISPLAY_NAME} is a free, local-first A2Z DSA sheet tracker. ${DSA_LEETCODE_LINKS_PITCH} Mark problems solved, star them for revision, and save notes in your browser - no account.`,
  },
  {
    question: "How many DSA problems are on the A2Z sheet in dsa.rip?",
    answer: `The tracker includes ${TOTAL} problems across Easy (${TOTAL_BY_DIFF.Easy}), Medium (${TOTAL_BY_DIFF.Medium}), and Hard (${TOTAL_BY_DIFF.Hard}), organized into topic steps with LeetCode and other practice resources when available.`,
  },
  {
    question: "Is my DSA progress saved to a server?",
    answer:
      "No. Solved status, revision stars, and notes stay in this browser’s localStorage only. Nothing is uploaded; clearing site data or switching browsers resets progress unless you export it yourself.",
  },
  {
    question: "Do I need an account to use the free A2Z DSA sheet tracker?",
    answer:
      "No account is required. Open dsa.rip and start tracking immediately. Your progress never leaves the device you are using.",
  },
];

/** Topic step titles for crawlable ItemList / on-page outline. */
export const DSA_SEO_TOPIC_STEPS: ReadonlyArray<{ stepNo: number; title: string }> =
  SHEET.map((s) => ({ stepNo: s.stepNo, title: s.stepTitle }));

/**
 * Builds absolute asset URL under the canonical origin.
 */
export function dsaAbsoluteUrl(path: string): string {
  if (path.length === 0) return DSA_SITE_ORIGIN;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${DSA_SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * WebSite + WebApplication JSON-LD for entity understanding (Google + AI crawlers).
 */
export function buildDsaWebApplicationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["WebSite", "WebApplication"],
    "@id": `${DSA_CANONICAL_URL}#app`,
    name: DSA_PRODUCT_DISPLAY_NAME,
    alternateName: [
      "A2Z DSA sheet",
      "AtoZ DSA sheet",
      "A2ZDSA",
      "A2Z sheet",
      "DSA A2Z Tracker",
      "Striver A2Z sheet with LeetCode links",
      "Free A2Z DSA sheet tracker",
      "DSA rip",
    ],
    url: DSA_CANONICAL_URL,
    description: DSA_SEO_DESCRIPTION,
    applicationCategory: "EducationalApplication",
    applicationSubCategory: "Coding interview preparation",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and a modern browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    audience: {
      "@type": "Audience",
      geographicArea: {
        "@type": "Country",
        name: "India",
      },
      audienceType: "Software engineering and coding interview candidates",
    },
    featureList: [
      "Free Striver A2Z / AtoZ DSA sheet progress tracking",
      "Public LeetCode, GFG, and TUF links in always-on sheet columns",
      "Mark problems solved",
      "Revision starring",
      "Per-problem notes",
      "Difficulty filters and search",
      "Local-only storage (no account)",
    ],
    creator: {
      "@type": "Person",
      name: CREATOR_DISPLAY_NAME,
      url: CREATOR_PORTFOLIO_URL,
      sameAs: [CREATOR_TWITTER_URL],
    },
    author: {
      "@type": "Person",
      name: CREATOR_DISPLAY_NAME,
      url: CREATOR_PORTFOLIO_URL,
      sameAs: [CREATOR_TWITTER_URL],
    },
    image: DSA_OG_IMAGE_URL,
    screenshot: DSA_OG_IMAGE_URL,
    inLanguage: DSA_CONTENT_LANGUAGE,
    isAccessibleForFree: true,
    keywords: DSA_SEO_KEYWORDS,
  };
}

/**
 * FAQPage JSON-LD for rich results and AI answer engines.
 */
export function buildDsaFaqPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${DSA_CANONICAL_URL}#faq`,
    mainEntity: DSA_SEO_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * ItemList of A2Z topic steps so crawlers see the sheet outline in structured data.
 */
export function buildDsaTopicListJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${DSA_CANONICAL_URL}#topics`,
    name: "A2Z DSA sheet topics on dsa.rip",
    numberOfItems: DSA_SEO_TOPIC_STEPS.length,
    itemListElement: DSA_SEO_TOPIC_STEPS.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Step ${step.stepNo}: ${step.title}`,
    })),
  };
}

/**
 * BreadcrumbList for the single-page app (home only) - keeps entity graph clean.
 */
export function buildDsaBreadcrumbJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: DSA_CANONICAL_URL,
      },
    ],
  };
}

/** Twitter handle without @ for some meta consumers. */
export const DSA_TWITTER_SITE = CREATOR_TWITTER_HANDLE;
