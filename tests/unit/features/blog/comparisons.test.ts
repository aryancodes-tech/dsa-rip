import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildBlogIndexHead, buildComparisonHead } from "@/constants/blog-seo";
import { DSA_SITE_ORIGIN } from "@/constants/seo";
import {
  BLOG_PATH,
  COMPARISONS,
  comparisonPath,
  findComparison,
  SHEET_LINK_COUNTS,
} from "@/data/comparisons";
import { TOTAL } from "@/data/sheet";

describe("comparison content and discovery", () => {
  it("has unique, supported article URLs and substantial original copy", () => {
    expect(COMPARISONS).toHaveLength(5);
    expect(new Set(COMPARISONS.map((item) => item.slug)).size).toBe(COMPARISONS.length);
    expect(new Set(COMPARISONS.map((item) => item.seoTitle)).size).toBe(COMPARISONS.length);
    expect(new Set(COMPARISONS.map((item) => item.description)).size).toBe(COMPARISONS.length);
    for (const item of COMPARISONS) {
      expect(item.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(findComparison(item.slug)).toBe(item);
      expect(item.rows.length).toBeGreaterThanOrEqual(5);
      expect(item.sections.length).toBeGreaterThanOrEqual(3);
      expect(item.questions.length).toBeGreaterThanOrEqual(3);
      expect(item.sources.length).toBeGreaterThanOrEqual(2);
      for (const source of item.sources) {
        expect(new URL(source.url).protocol).toBe("https:");
      }
    }
    expect(findComparison("missing-page")).toBeUndefined();
  });

  it("keeps practice-link row counts bounded by the actual sheet size", () => {
    for (const count of Object.values(SHEET_LINK_COUNTS)) {
      expect(count).toBeGreaterThan(0);
      expect(count).toBeLessThanOrEqual(TOTAL);
    }
  });

  it("assigns each comparison a unique canonical and article structured data", () => {
    const index = buildBlogIndexHead();
    expect(index.links).toEqual([{ rel: "canonical", href: DSA_SITE_ORIGIN + BLOG_PATH }]);
    for (const item of COMPARISONS) {
      const head = buildComparisonHead(item);
      const canonical = DSA_SITE_ORIGIN + comparisonPath(item.slug);
      expect(head.links).toEqual([{ rel: "canonical", href: canonical }]);
      expect(head.meta).toContainEqual({ property: "og:url", content: canonical });
      expect(head.meta).toContainEqual({ property: "og:type", content: "article" });
      expect(head.meta).toContainEqual({ title: item.seoTitle });
      expect(head.meta).toContainEqual({ name: "description", content: item.description });
      const schema = head.meta.find((entry) => "script:ld+json" in entry);
      expect(schema).toBeDefined();
      expect(JSON.stringify(schema)).toContain('"@type":"BlogPosting"');
      expect(JSON.stringify(schema)).toContain('"@type":"BreadcrumbList"');
    }
  });

  it("keeps the sitemap and llms.txt aligned with the article registry", () => {
    const sitemap = readFileSync(
      new URL("../../../../public/sitemap.xml", import.meta.url),
      "utf8",
    );
    const llms = readFileSync(new URL("../../../../public/llms.txt", import.meta.url), "utf8");
    const expectedUrls = [
      DSA_SITE_ORIGIN + "/",
      DSA_SITE_ORIGIN + BLOG_PATH,
      ...COMPARISONS.map((entry) => DSA_SITE_ORIGIN + comparisonPath(entry.slug)),
    ];
    const actualUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(new Set(actualUrls)).toEqual(new Set(expectedUrls));
    for (const url of expectedUrls.slice(1)) expect(llms).toContain(url);
  });
});
