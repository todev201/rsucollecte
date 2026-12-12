import fs from 'fs';
import path from 'path';

const read = (relativePath:string) => fs.readFileSync(
  path.resolve(__dirname, '..', '..', relativePath),
  'utf8',
);

describe('head and spouse sex validation', () => {
  it('alerts immediately when editing a stored couple into a same-sex conflict', () => {
    const section3 = read('Section3.tsx');
    const section3Part2 = read('Section3_2.tsx');

    expect(section3).toContain('conflictsWithStoredCoupleSex(value)');
    expect(section3).toContain("'Incohérence de sexe'");
    expect(section3Part2).toContain("value === '2#Conjoint(e)' && await conflictsWithStoredHeadSex()");
    expect(section3Part2).toContain("setLienParenteAvecChefMenage('')");
  });
});
