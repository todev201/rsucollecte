import fs from "fs";
import path from "path";

const read = (relativePath: string) =>
  fs.readFileSync(path.resolve(__dirname, "..", "..", relativePath), "utf8");

describe("UI-1 reusable presentation structure", () => {
  it("exposes question hierarchy and accessible validation feedback", () => {
    const source = read("ui/QuestionHeader.tsx");
    expect(source).toContain("referenceBadge");
    expect(source).toContain("Obligatoire");
    expect(source).toContain('accessibilityLiveRegion="polite"');
  });

  it("groups the housing summary without changing its edit destination", () => {
    const source = read("Resume.tsx");
    expect(source).toContain('<SummaryGroup title="Cadre de vie">');
    expect(source).toContain('<SummaryGroup title="Eau">');
    expect(source).toContain('<SummaryGroup title="Construction">');
    expect(source).toContain('<SummaryGroup title="Services essentiels">');
    expect(source).toContain('openSection("Logement,eau et assainissement")');
  });

  it("uses the reusable question header for priority Section 4 questions", () => {
    const source = read("Section4.tsx");
    for (const reference of ["S4Q1", "S4Q2", "S4Q3", "S4Q4", "S4Q5", "S4Q6"]) {
      expect(source).toContain(`reference="${reference}"`);
    }
  });
});
