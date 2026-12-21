import { createFileRoute } from "@tanstack/react-router";
import { CREATOR_DISPLAY_NAME } from "@/constants/creator";
import { SheetPage } from "@/features/sheet";
import {
  DSA_CANONICAL_URL,
  DSA_OG_DESCRIPTION,
  DSA_OG_IMAGE_URL,
  DSA_SEO_DESCRIPTION,
  DSA_SEO_TITLE,
  DSA_SEO_KEYWORDS,
  buildDsaWebApplicationJsonLd,
  buildDsaFaqPageJsonLd,
  buildDsaTopicListJsonLd,
  buildDsaBreadcrumbJsonLd,
} from "@/constants/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: DSA_SEO_TITLE },
      { name: "author", content: CREATOR_DISPLAY_NAME },
      { name: "keywords", content: DSA_SEO_KEYWORDS },
      { name: "description", content: DSA_SEO_DESCRIPTION },
      { property: "og:title", content: DSA_SEO_TITLE },
      { property: "og:description", content: DSA_OG_DESCRIPTION },
      { property: "og:url", content: DSA_CANONICAL_URL },
      { property: "og:image", content: DSA_OG_IMAGE_URL },
      { name: "twitter:title", content: DSA_SEO_TITLE },
      { name: "twitter:description", content: DSA_OG_DESCRIPTION },
      { name: "twitter:image", content: DSA_OG_IMAGE_URL },
      { "script:ld+json": buildDsaWebApplicationJsonLd() },
      { "script:ld+json": buildDsaFaqPageJsonLd() },
      { "script:ld+json": buildDsaTopicListJsonLd() },
      { "script:ld+json": buildDsaBreadcrumbJsonLd() },
    ],
    links: [{ rel: "canonical", href: DSA_CANONICAL_URL }],
  }),
  component: SheetPage,
});
