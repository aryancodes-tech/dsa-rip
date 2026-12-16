import { describe, expect, it } from "vitest";
import {
  canonicalHostRedirectResponse,
  canonicalHostRedirectUrl,
} from "@/lib/host-canonical";

describe("canonicalHostRedirectUrl", () => {
  it("sends apex and http variants to https://www.dsa.rip", () => {
    expect(canonicalHostRedirectUrl("http://dsa.rip/")).toBe("https://www.dsa.rip/");
    expect(canonicalHostRedirectUrl("https://dsa.rip/")).toBe("https://www.dsa.rip/");
    expect(canonicalHostRedirectUrl("http://www.dsa.rip/")).toBe("https://www.dsa.rip/");
    expect(canonicalHostRedirectUrl("https://dsa.rip/foo?x=1")).toBe(
      "https://www.dsa.rip/foo?x=1",
    );
  });

  it("returns null for the canonical host over HTTPS", () => {
    expect(canonicalHostRedirectUrl("https://www.dsa.rip/")).toBeNull();
    expect(canonicalHostRedirectUrl("https://www.dsa.rip/sheet")).toBeNull();
  });

  it("ignores localhost and preview hosts", () => {
    expect(canonicalHostRedirectUrl("http://127.0.0.1:8080/")).toBeNull();
    expect(canonicalHostRedirectUrl("http://localhost:8080/")).toBeNull();
    expect(canonicalHostRedirectUrl("https://dsa-rip.vercel.app/")).toBeNull();
  });
});

describe("canonicalHostRedirectResponse", () => {
  it("returns a 308 with Location when a redirect is needed", () => {
    const response = canonicalHostRedirectResponse("https://dsa.rip/");
    expect(response).not.toBeNull();
    expect(response?.status).toBe(308);
    expect(response?.headers.get("Location")).toBe("https://www.dsa.rip/");
  });
});
