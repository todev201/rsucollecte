import {
  buildHouseholdRegistrationNumber,
  hasUsableZoneAssignments,
  isValidGpsCapture,
  nextDocumentaryNumber,
  resolveZoneAssignment,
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

  it('conserve une ZD qui porte déjà son identifiant', () => {
    const selected = {idZdc:'ZD-12', numeroZdc:'12', codeLocalite:'LOC-1'};
    expect(resolveZoneAssignment(selected, [])).toEqual(selected);
  });

  it('retrouve sans invention une ZD mise en cache à partir de son numéro et de sa localité', () => {
    const assignment = {
      idZdc:'ZD-12', numeroZdc:'12', numeroZc:'3', codeLocalite:'LOC-1',
      nomZdc:'ZD Centre',
    };
    expect(resolveZoneAssignment(
      {numeroZdc:12, numeroZc:'3', codeLocalite:'LOC-1'},
      [assignment],
    )).toEqual(assignment);
  });

  it('refuse une correspondance de ZD absente ou ambiguë', () => {
    const selected = {numeroZdc:'12', codeLocalite:'LOC-1'};
    expect(resolveZoneAssignment(selected, [])).toBeNull();
    expect(resolveZoneAssignment(selected, [
      {idZdc:'ZD-A', numeroZdc:'12', codeLocalite:'LOC-1'},
      {idZdc:'ZD-B', numeroZdc:'12', codeLocalite:'LOC-1'},
    ])).toBeNull();
  });

  it('détecte les anciennes affectations locales sans identifiant ZD', () => {
    expect(hasUsableZoneAssignments([
      {numeroZdc:'12', nomZdc:'AH12', idZdc:''},
    ])).toBe(false);
    expect(hasUsableZoneAssignments([
      {numeroZdc:'12', nomZdc:'AH12', idZdc:'ZD-12'},
    ])).toBe(true);
  });
  it('accepte uniquement une capture GPS complete et exploitable', () => {
    expect(isValidGpsCapture('-1.5234', '12.3456', '4.8')).toBe(true);
    expect(isValidGpsCapture('', '12.3456', '4.8')).toBe(false);
    expect(isValidGpsCapture('-1.5234', '', '4.8')).toBe(false);
    expect(isValidGpsCapture('-1.5234', '12.3456', '')).toBe(false);
    expect(isValidGpsCapture('181', '12.3456', '4.8')).toBe(false);
    expect(isValidGpsCapture('-1.5234', '91', '4.8')).toBe(false);
    expect(isValidGpsCapture('-1.5234', '12.3456', '-1')).toBe(false);
  });
});
