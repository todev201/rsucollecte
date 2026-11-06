import fs from "fs";
import path from "path";

const root = path.resolve(__dirname, "..", "..", "..");
const read = (relativePath: string) =>
  fs.readFileSync(path.join(root, relativePath), "utf8");

describe("UI-2 questionnaire modernization", () => {
  const questionnaireScreens = [
    "components/Section1.tsx",
    "components/Section3.tsx",
    "components/Section3_2.tsx",
    "components/Section5.tsx",
    "components/Section5_2.tsx",
    "components/Section6.tsx",
    "components/Section6_2.tsx",
    "components/Section7.tsx",
    "components/Section8.tsx",
  ];

  it.each(questionnaireScreens)(
    "%s uses the common visual language and section context",
    (screen) => {
      const source = read(screen);
      expect(source).toContain("QUESTIONNAIRE_STYLES");
      expect(source).toContain("<SectionIntro");
    }
  );

  it("modernizes collection start and end without changing their navigation targets", () => {
    const start = read("components/DateHeure.tsx");
    const end = read("components/DateHeure2.tsx");
    expect(start).toContain('title="Début de la collecte"');
    expect(start).toContain('navigation.navigate("Identification du ménage")');
    expect(end).toContain('title="Fin de la collecte"');
    expect(end).toContain(
      "navigation.navigate('Recapitulatif des données saisies')"
    );
  });

  it("keeps the member actions and accessibility-sized modern controls", () => {
    const members = read("views/todo/Membres.tsx");
    expect(members).toContain("Ajouter un nouveau membre");
    expect(members).toContain("Terminer la saisie des membres");
    expect(members).toContain("height: 52");
  });

  it("keeps UI-1 summary groups and edit destination", () => {
    const resume = read("components/Resume.tsx");
    expect(resume).toContain("<SummaryCard");
    expect(resume).toContain('<SummaryGroup title="Eau">');
    expect(resume).toContain('openSection("Logement,eau et assainissement")');
  });
});
