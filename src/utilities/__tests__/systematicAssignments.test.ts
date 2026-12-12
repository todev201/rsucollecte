import {
  hasUsableLocalityAssignments,
  isSystematicPassage,
  normalizeSystematicLocalities,
} from '../systematicAssignments';

describe('systematic assignments contract', () => {
  it('accepts only the systematic passage', () => {
    expect(isSystematicPassage('SYSTEMATIQUE')).toBe(true);
    expect(isSystematicPassage(' systematique ')).toBe(true);
    expect(isSystematicPassage('DENOMBREMENT')).toBe(false);
    expect(isSystematicPassage(undefined)).toBe(false);
  });

  it('uses a locality without requiring a ZD identifier', () => {
    expect(hasUsableLocalityAssignments([{codeLocalite: '1121001', idZdc: null}])).toBe(true);
    expect(hasUsableLocalityAssignments([{codeLocalite: ''}])).toBe(false);
  });

  it('preserves the new backend locality fields', () => {
    const [locality] = normalizeSystematicLocalities([{
      codeLocalite: '1121001', nomLocalite: 'TEST-Babi', libelleLocalite: 'TEST-Babi',
      nomRegion: 'Centre', nomProvince: 'Kadiogo', nomCommune: 'TEST-COMMUNE2',
      codeRegion: '3', codeProvince: '11', codeCommune: '1121', quota: 15,
      zd: true, milieuResidence: '1', menagePreidentifies: null,
    }]);

    expect(locality).toMatchObject({
      codeLocalite: '1121001', nomLocalite: 'TEST-Babi', quota: 15,
      qouta: 15, zd: true, milieuResidence: '1', idZdc: null,
    });
  });
});
