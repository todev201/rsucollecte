import fs from "fs";
import path from "path";

const resume = fs.readFileSync(
  path.resolve(__dirname, "..", "..", "Resume.tsx"),
  "utf8"
);

describe("systematic payload preview", () => {
  it("uses preview mode without replacing the strict payload builder", () => {
    expect(resume).toContain("{preview: true, previewIssues}");
    expect(resume).toContain("createSystematicCollectionContractTemplate()");
    expect(resume).toContain("const inspectionJson = JSON.stringify(payload, null, 2)");
    expect(resume).toContain("setSystematicPayloadPreview(inspectionJson)");
    expect(resume).not.toContain("[MASQUÉ]");
    expect(resume).not.toContain("[MASQUÉE]");
    expect(resume).not.toContain("[PHOTO MASQUÉE]");
    expect(resume).toContain("Contrat mobile systématique V1");
    expect(resume).toContain("Clipboard.setString(systematicPayloadPreview)");
    expect(resume).toContain("payloadErrorsTitle");
  });
});
