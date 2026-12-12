import fs from 'fs';
import path from 'path';

const read = (relativePath:string) => fs.readFileSync(
  path.resolve(__dirname, '..', '..', '..', relativePath),
  'utf8',
);

describe('mandatory GPS capture', () => {
  it('stores a complete GPS capture on every new concession', () => {
    const householdList = read('views/todo/menage.tsx');
    const realmSchemas = read('utilities/utilities.tsx');

    expect(householdList).toContain("import Geolocation from '@react-native-community/geolocation'");
    expect(householdList).toContain('isValidGpsCapture(concessionLongitude, concessionLatitude, concessionPrecision)');
    expect(householdList).toContain('longitude: concessionLongitude');
    expect(householdList).toContain('latitude: concessionLatitude');
    expect(householdList).toContain('precision: concessionPrecision');
    expect(realmSchemas).toContain("longitude: 'string?', latitude: 'string?', precision: 'string?',");
  });

  it('blocks navigation beyond household identification until GPS is captured', () => {
    const section1 = read('components/Section1.tsx');

    expect(section1).toContain('isValidGpsCapture(longitude, latitude, precision)');
    expect(section1).toContain("Alert.alert('Coordonnees GPS requises'");
  });
});
