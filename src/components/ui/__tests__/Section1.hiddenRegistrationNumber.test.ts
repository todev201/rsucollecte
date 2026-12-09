import fs from "fs";
import path from "path";

const source = fs.readFileSync(
  path.resolve(__dirname, "..", "..", "Section1.tsx"),
  "utf8"
);

describe("Section 1 registration number visibility", () => {
  it("keeps the calculated value in the data flow without rendering its field", () => {
    expect(source).toContain(
      "const [numeroEnregistrement,setNumeroEnregistrement]"
    );
    expect(source).toContain("numeroEnregistrement,");
    expect(source).not.toContain("Numéro d’enregistrement final");
    expect(source).not.toContain(
      "<TextInput value={numeroEnregistrement} editable={false}"
    );
  });
});
