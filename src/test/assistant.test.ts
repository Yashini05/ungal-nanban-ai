import { describe, expect, it } from "vitest";
import { guidedAssistant } from "@/lib/assistant";
import { searchSchemes } from "@/lib/schemes";

describe("guided assistant", () => {
  it("asks follow-ups one at a time, then offers results", () => {
    const a = guidedAssistant.reply({ category: "farmers", lang: "en", step: 0, userText: "crop loan" });
    expect(a.showResults).toBe(false);
    const b = guidedAssistant.reply({ category: "farmers", lang: "en", step: 2, userText: "paddy" });
    expect(b.showResults).toBe(true);
  });
});
describe("search", () => {
  it("understands Tamil and Tanglish words", () => {
    expect(searchSchemes("விவசாயி").length).toBeGreaterThan(0);
    expect(searchSchemes("vivasaya kadan").map((s) => s.id)).toContain("kcc");
  });
});
