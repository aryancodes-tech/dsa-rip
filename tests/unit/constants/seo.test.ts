import { describe, expect, it } from "vitest";
import {
  DSA_CONTENT_LANGUAGE,
  DSA_OG_LOCALE,
  DSA_OG_LOCALE_ALTERNATE,
  DSA_SEO_DESCRIPTION,
  DSA_SEO_FAQS,
  DSA_SEO_KEYWORDS,
  DSA_SEO_TITLE,
  buildDsaWebApplicationJsonLd,
} from "@/constants/seo";

describe("SEO targeting (GSC A2Z + India)", () => {
  it("leads the SERP title with A2Z / AtoZ query language", () => {
    expect(DSA_SEO_TITLE.toLowerCase()).toContain("a2z dsa sheet");
    expect(DSA_SEO_TITLE.toLowerCase()).toContain("atoz");
    expect(DSA_SEO_TITLE.toLowerCase()).toContain("leetcode");
  });

  it("keeps the meta description mobile-friendly and keyword-led", () => {
    expect(DSA_SEO_DESCRIPTION.toLowerCase()).toContain("a2z");
    expect(DSA_SEO_DESCRIPTION.toLowerCase()).toContain("atoz");
    expect(DSA_SEO_DESCRIPTION.length).toBeLessThanOrEqual(165);
  });

  it("includes top GSC spellings in keywords", () => {
    const lower = DSA_SEO_KEYWORDS.toLowerCase();
    expect(lower).toContain("a2z dsa sheet");
    expect(lower).toContain("atoz dsa sheet");
    expect(lower).toContain("a2zdsa");
  });

  it("targets India English locale signals", () => {
    expect(DSA_OG_LOCALE).toBe("en_IN");
    expect(DSA_OG_LOCALE_ALTERNATE).toBe("en_US");
    expect(DSA_CONTENT_LANGUAGE).toBe("en-IN");
  });

  it("exposes India audience + INR free offer in WebApplication JSON-LD", () => {
    const ld = buildDsaWebApplicationJsonLd();
    expect(ld.inLanguage).toBe("en-IN");
    expect(ld.areaServed).toEqual({ "@type": "Country", name: "India" });
    const offers = ld.offers as { priceCurrency?: string; price?: string };
    expect(offers.priceCurrency).toBe("INR");
    expect(offers.price).toBe("0");
    const names = ld.alternateName as string[];
    expect(names.some((n) => n.toLowerCase().includes("atoz"))).toBe(true);
  });

  it("ships FAQs that mirror A2Z / AtoZ / LeetCode-link intent", () => {
    const joined = DSA_SEO_FAQS.map((f) => `${f.question} ${f.answer}`).join(" ").toLowerCase();
    expect(joined).toContain("a2z dsa sheet");
    expect(joined).toContain("atoz");
    expect(joined).toContain("leetcode");
  });
});
