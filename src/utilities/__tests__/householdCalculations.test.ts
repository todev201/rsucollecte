import {
  computeAnimalTotal,
  computeCollectionDuration,
  computeDemographicAggregates,
  computeNonProductiveAssetsTotal,
  computeProductiveAssetsTotal,
  computeWaterAccess,
} from '../householdCalculations';

describe('household calculations', () => {
  it.each([
    ['1#Barrage', '2#Non'],
    ['2#Puits', '2#Non'],
    ['3#Puits busé', '2#Non'],
    ['4#Pompage', '1#Oui'],
    ['5#Forage', '1#Oui'],
    ['6#Fontaine', '1#Oui'],
    ['7#Robinet', '1#Oui'],
    ['10#Autre', ''],
  ])('computes water access from %s', (source, expected) => {
    expect(computeWaterAccess(source)).toBe(expected);
  });

  it('computes demographic aggregates from valid members', () => {
    const members: any[] = [
      {age: 3, partie2: {travail: '3#Non'}},
      {age: 10, partie2: {travail: '3#Non'}},
      {age: 16, partie2: {travail: '1#Oui-salarié'}},
      {age: 35, partie2: {travail: '2#Oui-non salarié'}},
    ];
    expect(computeDemographicAggregates(members)).toEqual({
      under5: 1,
      age5To14: 1,
      age15To17: 1,
      age18Plus: 1,
      age0To14: 2,
      total: 4,
      working: 2,
    });
  });

  it('never returns a negative collection duration', () => {
    expect(computeCollectionDuration('2026-10-02', '08:00', '2026-10-02', '09:35'))
      .toBe('0j 01h 35min');
    expect(computeCollectionDuration('2026-10-02', '09:35', '2026-10-02', '08:00'))
      .toBe('0j 00h 00min');
  });

  it('uses the same numeric sum for animal and asset persistence', () => {
    expect(computeAnimalTotal({
      camelins: '1', bovins: '2', caprins: '3', ovins: '4', equins: '5',
      asins: '6', porcins: '7', volailles: '8', autres: '9',
    })).toBe(45);
    expect(computeProductiveAssetsTotal(['1', '2', '3'])).toBe(6);
    expect(computeNonProductiveAssetsTotal(['1', '', '3'])).toBe(4);
  });
});
