import { describe, expect, it } from "vitest";
import {
  buildAddPayload,
  hostnameFromUrl,
  inferCategoryFromTags,
  inferPulseFromTags,
  linkToHeadline,
  validateAddPayload,
} from "./generate";
import type { LinkItem } from "@/types/canvas";

describe("validateAddPayload", () => {
  it("requires URL and title for links", () => {
    expect(validateAddPayload("link", { url: "", title: "x" })).toMatch(/URL/);
    expect(validateAddPayload("link", { url: "https://a.com", title: "" })).toMatch(/Title/);
    expect(validateAddPayload("link", { url: "not-a-url", title: "T" })).toMatch(/valid/);
    expect(validateAddPayload("link", { url: "https://a.com", title: "T" })).toBeNull();
  });
});

describe("buildAddPayload", () => {
  it("builds link payload", () => {
    const p = buildAddPayload("link", {
      url: "https://example.com/p",
      title: "Hello",
      source: "Prof · Substack",
      take: "read this",
    }, ["AI"]);
    expect(p?.type).toBe("link");
    if (p?.type === "link") {
      expect(p.url).toBe("https://example.com/p");
      expect(p.take).toBe("read this");
    }
  });
});

describe("linkToHeadline", () => {
  it("generates headline from link", () => {
    const link: LinkItem = {
      id: "1",
      type: "link",
      title: "Essay",
      url: "https://prof.substack.com/p/x",
      source: "Prof · Substack",
      tags: ["AI", "ESSAY"],
      createdAt: "2026-01-01",
    };
    const h = linkToHeadline(link);
    expect(h.type).toBe("headline");
    expect(h.category).toBe("ESSAY");
    expect(h.pulse).toBe("hot");
  });
});

describe("hostnameFromUrl", () => {
  it("strips www", () => {
    expect(hostnameFromUrl("https://www.wired.com/x")).toBe("wired.com");
  });
});

describe("inferCategoryFromTags", () => {
  it("prefers wire categories", () => {
    expect(inferCategoryFromTags(["AI", "NEWS"])).toBe("NEWS");
  });
});

describe("inferPulseFromTags", () => {
  it("marks security topics as hot", () => {
    expect(inferPulseFromTags(["SECURITY"])).toBe("hot");
  });

  it("marks essays as cool", () => {
    expect(inferPulseFromTags(["ESSAY"])).toBe("cool");
  });
});
