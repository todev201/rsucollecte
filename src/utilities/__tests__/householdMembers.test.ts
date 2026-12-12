jest.mock('realm', () => ({__esModule: true, default: {}}));
jest.mock('../utilities', () => ({getRealmKey2: jest.fn()}));

import {
  hasHeadSpouseRelationshipSexConflict,
  validateHouseholdMembersData,
} from '../householdMembers';

const adultHeadPart1 = (overrides: Record<string, unknown> = {}) => ({
  numeroOrdre: '1', nom: 'OUEDRAOGO', prenom: 'ALI', sexe: '1#Masculin',
  dateNaissance: '01-01-1990', age: '36', vieContinue: '1#Oui', intentionRester: '',
  presence: '1#Présent vu', acteNaissance: '1#Oui', possedePermis: '1#Oui',
  telephone: '70000001', telephoneRessource: '70000002', ...overrides,
});

const adultHeadPart2 = (overrides: Record<string, unknown> = {}) => ({
  numeroOrdre: '1', lienParenteAvecChefMenage: '1#Chef de ménage', repondant: '1#Oui',
  statut: '1#Résident', terrain: '2#Non', handicap: '1#Aucun handicap',
  maladieChronique: '2#Non', listeMaladieChronique: '', etatMatrimonial: '1#Marié',
  listeDocIdentite: '6#Aucun', typeDocIdentite: '', referenceDocIdentite: '',
  lieuDoc: '', dateDoc: '', travail: '3#Non', categorieSocioPro: '11#Retraité',
  lire: '1#Oui', frequenteAnneeEnCours: '2#Non', plusHauteClasseAchevee: '16#CM2',
  ...overrides,
});

const minorPart1 = (overrides: Record<string, unknown> = {}) => ({
  numeroOrdre: '2', nom: 'OUEDRAOGO', prenom: 'SALI', sexe: '2#Féminin',
  dateNaissance: '01-01-2016', age: '10', vieContinue: '2#Non', intentionRester: '1#Oui',
  presence: '1#Présent vu', acteNaissance: '1#Oui', possedePermis: '', telephone: '',
  telephoneRessource: '', ...overrides,
});

const minorPart2 = (overrides: Record<string, unknown> = {}) => ({
  numeroOrdre: '2', lienParenteAvecChefMenage: '3#Fils/Fille', repondant: '2#Non',
  statut: '1#Résident', handicap: '1#Aucun handicap', maladieChronique: '2#Non',
  listeMaladieChronique: '', lire: '1#Oui', frequenteAnneeEnCours: '1#Oui',
  plusHauteClasseAchevee: '13#CE1', statutPereBiologique: '1#Vivant dans le ménage',
  statutMereBiologique: '2#Vivante hors du ménage', numeroOrdreResponsable: '1',
  numeroOrdreMere: '', ...overrides,
});

const spousePart1 = (overrides: Record<string, unknown> = {}) => ({
  ...adultHeadPart1({
    numeroOrdre: '2', prenom: 'SALI', sexe: '2#Feminin',
    telephone: '', telephoneRessource: '',
  }),
  ...overrides,
});

const spousePart2 = (overrides: Record<string, unknown> = {}) => ({
  ...adultHeadPart2({
    numeroOrdre: '2', lienParenteAvecChefMenage: '2#Conjoint(e)',
    repondant: '2#Non', terrain: '',
  }),
  ...overrides,
});

const validateHead = (
  p1: Record<string, unknown> = {}, p2: Record<string, unknown> = {},
) => validateHouseholdMembersData([adultHeadPart1(p1)], [adultHeadPart2(p2)]);

describe('central household member validation', () => {
  it('signale le meme sexe uniquement pour un conjoint ou une conjointe', () => {
    expect(hasHeadSpouseRelationshipSexConflict(
      '1#Masculin', '1#Masculin', '2#Conjoint(e)',
    )).toBe(true);
    expect(hasHeadSpouseRelationshipSexConflict(
      '1#Masculin', '2#Feminin', '2#Conjoint(e)',
    )).toBe(false);
    expect(hasHeadSpouseRelationshipSexConflict(
      '1#Masculin', '1#Masculin', '3#Fils/Fille',
    )).toBe(false);
  });

  it('accepts a complete valid member', () => {
    expect(validateHead().valid).toBe(true);
  });

  it('does not require a non-applicable conditional answer', () => {
    expect(validateHead({vieContinue: '1#Oui', intentionRester: ''}).valid).toBe(true);
    expect(validateHead({}, {listeDocIdentite: '6#Aucun'}).valid).toBe(true);
  });

  it('rejects a missing applicable conditional answer', () => {
    const result = validateHead({vieContinue: '2#Non', intentionRester: ''});
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toContain('intention de rester');
  });

  it('does not count a person who does not intend to remain in the household', () => {
    const result = validateHouseholdMembersData(
      [adultHeadPart1(), minorPart1({intentionRester: '2#Non'})],
      [adultHeadPart2(), minorPart2()],
    );
    expect(result.valid).toBe(true);
    expect(result.memberCount).toBe(1);
    expect(result.completeMemberCount).toBe(1);
  });

  it('rejects a head without the required phone', () => {
    expect(validateHead({telephone: ''}).valid).toBe(false);
  });

  it('rejects an incomplete parent/responsible branch for a minor', () => {
    const result = validateHouseholdMembersData(
      [adultHeadPart1(), minorPart1()],
      [adultHeadPart2(), minorPart2({numeroOrdreResponsable: ''})],
    );
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toContain('personne responsable');
  });

  it('rejects handicap Yes without detail', () => {
    expect(validateHead({}, {handicap: '1#Oui'}).valid).toBe(false);
  });

  it('accepts handicap No without detail', () => {
    expect(validateHead({}, {handicap: '1#Aucun handicap'}).valid).toBe(true);
  });

  it('rejects chronic disease Other without a specification', () => {
    const result = validateHead({}, {
      maladieChronique: '1#Oui', listeMaladieChronique: '12#Autre',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toContain('autre maladie chronique');
  });

  it('requires document details only for documentary reference codes 1 to 4', () => {
    expect(validateHead({}, {listeDocIdentite: '1#CNIB'}).valid).toBe(false);
    expect(validateHead({}, {listeDocIdentite: '7#Justificatif Identifiant de base'}).valid).toBe(true);
  });

  it('accepts a head and spouse of opposite sexes', () => {
    const result = validateHouseholdMembersData(
      [adultHeadPart1(), spousePart1()],
      [adultHeadPart2(), spousePart2()],
    );
    expect(result.valid).toBe(true);
  });

  it('rejects a spouse of the same sex as the head', () => {
    const result = validateHouseholdMembersData(
      [adultHeadPart1(), spousePart1({sexe: '1#Masculin'})],
      [adultHeadPart2(), spousePart2()],
    );
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toContain('sexe opposé');
  });
});
