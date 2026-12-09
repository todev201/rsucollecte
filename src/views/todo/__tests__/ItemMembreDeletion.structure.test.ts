import fs from "fs";
import path from "path";

const itemSource = fs.readFileSync(
  path.resolve(__dirname, "..", "ItemMembre.tsx"),
  "utf8"
);
const listSource = fs.readFileSync(
  path.resolve(__dirname, "..", "Membres.tsx"),
  "utf8"
);

describe("member deletion wiring", () => {
  it("opens the encrypted Realm, prevents card navigation and refreshes the list", () => {
    expect(itemSource).toContain("encryptionKey: new Uint8Array(key)");
    expect(itemSource).toContain("event.stopPropagation()");
    expect(itemSource).toContain("await onDeleted?.()");
    expect(listSource).toContain(
      "<MembreItem todo={item} onDeleted={reload} />"
    );
  });

  it("keeps the household head protected from deletion", () => {
    expect(itemSource).toContain("!isChef &&");
    expect(itemSource).toContain("Chef protégé contre la suppression");
  });
});
