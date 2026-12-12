import fs from 'fs';
import path from 'path';

const read = (relativePath:string) => fs.readFileSync(
  path.resolve(__dirname, '..', '..', '..', relativePath),
  'utf8',
);

describe('systematic collection flow', () => {
  it('opens the systematic collection screen directly from a locality', () => {
    const item = read('views/todo/Item.tsx');
    const navigation = read('navigations/MainNavigation.tsx');

    expect(item).toContain("navigation.navigate('Collecte systématique')");
    expect(navigation).toContain('name="Collecte systématique"');
  });

  it('shows only locally created households for the selected locality', () => {
    const householdList = read('views/todo/menage.tsx');

    expect(householdList).not.toContain('menagePreIdentifies');
    expect(householdList).not.toContain('HOUSEHOLD_SOURCES.SERVEUR');
    expect(householdList).toContain('const resultat = locaux;');
  });

  it('refreshes obsolete cached assignments during login', () => {
    const login = read('views/auth/Login.tsx');

    expect(login).toContain("bol = 'localites_invalides'");
    expect(login).toContain("bol = 'passage_invalide'");
    expect(login).toContain("loginState == 'localites_invalides'");
    expect(login).toContain('await callServer()');
  });

  it('uses the systematic endpoint and checks the passage before persistence', () => {
    const login = read('views/auth/Login.tsx');
    const endpoints = read('api/endpoints.ts');

    expect(endpoints).toContain('services/ciblagegeo/api/systematique/data-enqueteur');
    expect(login).toContain('isSystematicPassage(donnees.typePassage)');
    expect(login).toContain('replaceSystematicLocalities(donnees.localites)');
    expect(login).not.toContain('charger-donnees-denombrement');
  });
});
