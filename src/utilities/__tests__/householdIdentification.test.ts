import {
  buildHouseholdRegistrationNumber,
  nextDocumentaryNumber,
  selectedCode,
} from '../householdIdentification';

describe('householdIdentification', () => {
  it('génère le prochain numéro local sans modifier les numéros existants', () => {
    expect(nextDocumentaryNumber([])).toBe(1);
    expect(nextDocumentaryNumber([1, 3, 2, null])).toBe(4);
  });

  it('concatène S1Q12 sans séparateur ni padding ajouté', () => {
    expect(buildHouseholdRegistrationNumber({
      codeRegion: '01', codeProvince: '02', codeCommune: '003',
      numeroZdc: '12', numeroConcession: 4, numeroMenage: 2,
    })).toBe('01020031242');
  });

  it('refuse un S1Q12 incomplet ou non numérique', () => {
    expect(buildHouseholdRegistrationNumber({
      codeRegion: '01', codeProvince: '', codeCommune: '003',
      numeroZdc: '12', numeroConcession: 4, numeroMenage: 2,
    })).toBe('');
  });

  it('extrait le code d’une modalité codifiée', () => {
    expect(selectedCode('2#PDI')).toBe('2');
  });
});
