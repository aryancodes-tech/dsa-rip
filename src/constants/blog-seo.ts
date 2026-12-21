import {
  DSA_CANONICAL_URL,
  DSA_CONTENT_LANGUAGE,
  DSA_OG_IMAGE_URL,
  dsaAbsoluteUrl,
} from "@/constants/seo";
import { DSA_PRODUCT_DISPLAY_NAME } from "@/constants/creator";
import {
  BLOG_DESCRIPTION,
  BLOG_PATH,
  BLOG_TITLE,
  COMPARISONS,
  COMPARISON_REVIEW_DATE,
  comparisonPath,
  type Comparison,
} from "@/data/comparisons";

function breadcrumb(items: { name: string; item: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, item }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

const blogBreadcrumb = [
  { name: "Home", item: DSA_CANONICAL_URL },
  { name: "Blog", item: dsaAbsoluteUrl(BLOG_PATH) },
];

function blogHead(
  title: string,
  description: string,
  canonical: string,
  schema: Record<string, unknown>,
  article = false,
) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: DSA_PRODUCT_DISPLAY_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:type", content: article ? "article" : "website" },
      { property: "og:image", content: DSA_OG_IMAGE_URL },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: DSA_OG_IMAGE_URL },
      { "script:ld+json": schema },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}

export function buildBlogIndexHead() {
  const url = dsaAbsoluteUrl(BLOG_PATH);
  return blogHead(BLOG_TITLE, BLOG_DESCRIPTION, url, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        url,
        name: BLOG_TITLE,
        description: BLOG_DESCRIPTION,
        inLanguage: DSA_CONTENT_LANGUAGE,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: COMPARISONS.length,
          itemListElement: COMPARISONS.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.title,
            url: dsaAbsoluteUrl(comparisonPath(item.slug)),
          })),
        },
      },
      breadcrumb(blogBreadcrumb),
    ],
  });
}

export function buildComparisonHead(comparison: Comparison) {
  const url = dsaAbsoluteUrl(comparisonPath(comparison.slug));
  const publisher = {
    "@type": "Organization",
    name: DSA_PRODUCT_DISPLAY_NAME,
    url: DSA_CANONICAL_URL,
  };
  return blogHead(
    comparison.seoTitle,
    comparison.description,
    url,
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: comparison.title,
          description: comparison.description,
          url,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          author: publisher,
          publisher,
          image: DSA_OG_IMAGE_URL,
          inLanguage: DSA_CONTENT_LANGUAGE,
          datePublished: COMPARISON_REVIEW_DATE,
          dateModified: COMPARISON_REVIEW_DATE,
          citation: comparison.sources.map((source) => source.url),
        },
        breadcrumb([...blogBreadcrumb, { name: comparison.title, item: url }]),
      ],
    },
    true,
  );
}
