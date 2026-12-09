import {validateHouseholdMembersData} from './householdMembers';

export const SYSTEMATIC_CONTRACT_VERSION = 'collecte-systematique-1.0' as const;

const nullFields = (fields: string[]) =>
  Object.fromEntries(fields.map(field => [field, null]));

/**
 * Documentation template only. It is never sent to the backend.
 * Every contract property is present even when no collection value exists.
 */
export const createSystematicCollectionContractTemplate = () => ({
  versionContrat: SYSTEMATIC_CONTRACT_VERSION,
  finAnticipee: {motif: null, etapeArret: null},
  territoire: nullFields([
    'idZdc', 'numeroZdc', 'numeroZc', 'codeLocalite', 'nomLocalite',
    'codeCommune', 'nomCommune', 'codeProvince', 'nomProvince', 'codeRegion',
    'nomRegion', 'milieu', 'quartier', 'zoneDenombrement',
  ]),
  concession: nullFields([
    'localConcessionId', 'numeroConcession', 'statutHabitation',
    'situationGeographique',
  ]),
  menage: {
    ...nullFields([
      'localHouseholdId', 'numeroMenage', 'numeroEnregistrement', 'typeMenage',
      'statutMenage', 'regionProvenanceMenage', 'provinceProvenanceMenage',
      'communeProvenanceMenage', 'localiteProvenanceMenage', 'paysOrigineMenage',
    ]),
    coordonneesGps: nullFields(['longitude', 'latitude', 'precision']),
  },
  controle: {
    debut: nullFields(['date', 'heure']),
    fin: nullFields(['date', 'heure']),
    duree: null,
    qrcode: null,
    repondant: nullFields(['nomPrenom', 'lienAvecChefMenage']),
    enqueteur: nullFields(['code', 'nom', 'prenom']),
    controleur: nullFields(['code', 'nom', 'prenom', 'contact']),
    superviseur: null,
  },
  membres: [{
    numeroOrdre: null,
    identificationDemographie: nullFields([
      'nom', 'prenom', 'surnom', 'sexe', 'dateNaissance', 'age', 'ageEnMois',
      'telephone', 'telephoneRessource', 'presence', 'vieContinue',
      'intentionRester', 'acteNaissance', 'possedePermis',
    ]),
    identifiantsDocuments: nullFields([
      'possedeWuri', 'possederJustificatifWuri', 'listeDocIdentite',
      'typeDocIdentite', 'referenceDocIdentite', 'lieuDoc', 'dateDoc',
      'justificationActCnib',
    ]),
    menageEtStatut: nullFields([
      'lienParenteAvecChefMenage', 'repondant', 'statut', 'etatMatrimonial',
      'terrain',
    ]),
    provenance: nullFields([
      'regionProvenance', 'provinceProvenance', 'communeProvenance',
      'localiteProvenance', 'paysOrigineRefugie',
    ]),
    filiationProtection: nullFields([
      'statutPereBiologique', 'statutMereBiologique', 'numeroOrdreMere',
      'numeroOrdreResponsable',
    ]),
    education: nullFields([
      'lire', 'frequenteAnneeEnCours', 'plusHauteClasseAchevee',
    ]),
    travail: nullFields([
      'travail', 'categorieSocioPro', 'autreCategorieProfessionnelle',
      'brancheActivite', 'serviceOuProduitEmployeur',
    ]),
    sante: nullFields([
      'handicap', 'maladieChronique', 'listeMaladieChronique',
    ]),
    photo: null,
  }],
  sections: {
    logementEauAssainissement: nullFields([
      'zoneResidence', 'typeLogementBatimentPrincipal',
      'principalSourceEauSaisonSeche', 'principalSourceEauSaisonPluvieuse',
      'accesEauPotableSaisonSeche', 'accesEauPotableSaisonPluvieuse', 'ordure',
      'natureMurBatimentPrincipal', 'natureToitureBatimentPrincipal', 'natureSol',
      'principalModeEclairage', 'typeAisance', 'statutOccupationLogement',
      'sourceEnergieCuisine', 'nombrePiecesLogement',
    ]),
    moyensExistence: {
      ...nullFields([
        'superficieTerrePossedee', 'superficieExploitee', 'superficieVivriere',
        'superficieRente', 'nombreRepasJour', 'aideRecue', 'origineAide',
      ]),
      elevage: nullFields([
        'possedeAnimaux', 'camelins', 'bovins', 'caprins', 'ovins', 'asins',
        'porcins', 'equins', 'volailles', 'autres', 'moutons', 'vaches',
      ]),
    },
    possessionBiens: {
      biensProductifs: nullFields([
        'tracteur', 'pulverisateur', 'multiculteur', 'charrette', 'charrue',
        'houeAsineEtoile', 'animauxTrait', 'semoir', 'groupeMotoPompe',
        'pompeManuelle', 'petitEquipementAgricole', 'panneauxSolaires',
        'brouette', 'poussePousse', 'camionnette', 'tricycleUtilitaire',
        'refrigerateurCongelateur', 'machineCoudre', 'machineLaver',
      ]),
      biensNonProductifs: nullFields([
        'automobile', 'moto', 'velo', 'television', 'posteRadio', 'climatiseur',
        'telephoneMobile', 'cuisiniere', 'foyerAmeliore', 'matelas', 'decodeur',
        'plaqueSolaire', 'ventilateurBrasseur', 'microOnde',
        'possedeOrdinateur',
      ]),
    },
    servicesSociaux: nullFields([
      'satisfactionBesoinEducation', 'raisonsEducation',
      'satisfactionBesoinSante', 'raisonsSante', 'premierRecoursEnfants',
      'premierRecoursMembre', 'assuranceMaladie', 'mutuelleSante',
      'nomMutuelleSante',
    ]),
    generalitesMenage: {observation: null},
  },
  calculs: nullFields([
    's5q9NombreAnimaux', 's6q1_21NombreBiensProductifs',
    's6q2_14NombreBiensNonProductifs', 's8q1NombrePersonnesTravaillant',
    's8q2_1MoinsDe5Ans', 's8q2_2De5A14Ans', 's8q2_3De15A17Ans',
    's8q2_4DixHuitAnsEtPlus', 's8q2_5De0A14Ans',
    's8q3_2TailleCollecte',
  ]),
  metadonneesCollecte: {
    origine: 'MOBILE',
    modeCollecte: 'SYSTEMATIQUE',
    statutPayload: 'TERMINE',
  },
});

const FORBIDDEN_PROPERTIES = new Set([
  'version', 'codeMenage', 'tailleMenagePi', 'coupon', 'numeroCoupon',
  'password', 'username', 'nomChefPre', 'prenomChefPre', 'telephoneChefPre',
  'taillePre', 'differenceTaille', 'explicationTaille', 'explicationChef',
  'personnesQuiTravail', 'enfantsZeroQuatorze', 'statutLocal',
  'serverHouseholdId', 'erreurSynchronisation', 'dateCreation',
  'dateDerniereModification', 'key',
]);

type AnyRecord = Record<string, any>;
let activePreviewIssues: string[] | null = null;

export type SystematicPayloadSnapshot = {
  household: AnyRecord | null;
  concession: AnyRecord;
  locality?: AnyRecord | null;
  section1?: AnyRecord | null;
  section2?: AnyRecord | null;
  section3Part1?: AnyRecord[];
  section3Part2?: AnyRecord[];
  section4?: AnyRecord | null;
  section5Part1?: AnyRecord | null;
  section5Part2?: AnyRecord | null;
  section6Part1?: AnyRecord | null;
  section6Part2?: AnyRecord | null;
  section7?: AnyRecord | null;
  section8?: AnyRecord | null;
  start?: AnyRecord | null;
  end?: AnyRecord | null;
  completed: boolean;
};

export type PayloadValidation = {valid: boolean; errors: string[]};

export class SystematicPayloadBuildError extends Error {
  errors: string[];
  constructor(errors: string[] | string) {
    const values = Array.isArray(errors) ? errors : [errors];
    super(values.join(' '));
    this.name = 'SystematicPayloadBuildError';
    this.errors = values;
  }
}

const text = (value: unknown) => value === null || value === undefined ? '' : String(value).trim();
const nullableText = (value: unknown) => text(value) || null;
const codeIs = (value: unknown, code: string) => text(value).startsWith(`${code}#`);
const previewNullOrThrow = (message: string): any => {
  if (activePreviewIssues) {
    activePreviewIssues.push(message);
    return null;
  }
  throw new SystematicPayloadBuildError(message);
};

export const toInteger = (value: unknown, path: string): number => {
  const raw = text(value);
  if (!/^-?\d+$/.test(raw)) return previewNullOrThrow(`${path} doit être un entier.`);
  const parsed = Number(raw);
  if (!Number.isSafeInteger(parsed)) return previewNullOrThrow(`${path} doit être un entier sûr.`);
  return parsed;
};

export const toNumber = (value: unknown, path: string): number => {
  const raw = text(value).replace(',', '.');
  if (!raw) return previewNullOrThrow(`${path} est obligatoire.`);
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return previewNullOrThrow(`${path} doit être numérique.`);
  return parsed;
};

export const toNullableInteger = (value: unknown, path: string): number | null =>
  text(value) ? toInteger(value, path) : null;
export const toNullableNumber = (value: unknown, path: string): number | null =>
  text(value) ? toNumber(value, path) : null;

const requiredText = (value: unknown, path: string) => {
  const result = text(value);
  if (!result) return previewNullOrThrow(`${path} est obligatoire.`);
  return result;
};

const nonNegativeInteger = (value: unknown, path: string) => {
  const result = toInteger(value, path);
  if (result === null) return null;
  if (result < 0) return previewNullOrThrow(`${path} doit être positif ou nul.`);
  return result;
};

const nonNegativeWholeMonths = (value: unknown, path: string) => {
  const result = toNumber(value, path);
  if (result === null) return null;
  if (result < 0) return previewNullOrThrow(`${path} doit être positif ou nul.`);
  return Math.floor(result);
};

const isoDate = (value: unknown) => {
  const raw = text(value);
  const dmy = raw.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  return dmy ? `${dmy[3]}-${dmy[2]}-${dmy[1]}` : raw;
};

const nullableWhen = (applicable: boolean, value: unknown) => applicable ? nullableText(value) : null;
const hasReferenceDocument = (value: unknown) => text(value).split('-')
  .some(item => ['1', '2', '3', '4'].includes(item.split('#')[0]));

const buildTerritory = (snapshot: SystematicPayloadSnapshot) => {
  const {household, concession, locality, section1} = snapshot;
  return {
    idZdc: requiredText(household?.idZdc ?? concession.idZdc ?? locality?.idZdc, 'territoire.idZdc'),
    numeroZdc: requiredText(household?.numeroZdc ?? concession.numeroZdc ?? locality?.numeroZdc, 'territoire.numeroZdc'),
    numeroZc: nullableText(household?.numeroZc ?? locality?.numeroZc),
    codeLocalite: requiredText(household?.codeLocalite ?? concession.codeLocalite ?? locality?.codeLocalite, 'territoire.codeLocalite'),
    nomLocalite: requiredText(locality?.libelleLocalite ?? section1?.localite, 'territoire.nomLocalite'),
    codeCommune: requiredText(locality?.codeCommune ?? section1?.codeCommune, 'territoire.codeCommune'),
    nomCommune: requiredText(locality?.nomCommune ?? section1?.nomCommune, 'territoire.nomCommune'),
    codeProvince: requiredText(locality?.codeProvince ?? section1?.codeProvince, 'territoire.codeProvince'),
    nomProvince: requiredText(locality?.nomProvince ?? section1?.nomProvince, 'territoire.nomProvince'),
    codeRegion: requiredText(locality?.codeRegion ?? section1?.codeRegion, 'territoire.codeRegion'),
    nomRegion: requiredText(locality?.nomRegion ?? section1?.nomRegion, 'territoire.nomRegion'),
    milieu: requiredText(locality?.milieuResidence ?? section1?.residence, 'territoire.milieu'),
    quartier: nullableText(section1?.quartier),
    zoneDenombrement: nullableText(section1?.zoneDenombrement),
  };
};

const buildConcession = (concession: AnyRecord) => ({
  localConcessionId: requiredText(concession.localConcessionId, 'concession.localConcessionId'),
  numeroConcession: nonNegativeInteger(concession.numeroConcession, 'concession.numeroConcession'),
  statutHabitation: requiredText(concession.statutHabitation, 'concession.statutHabitation'),
  situationGeographique: nullableText(concession.situationGeographique),
});

const buildHousehold = (household: AnyRecord, section1: AnyRecord) => {
  const status = requiredText(section1.statutMenage, 'menage.statutMenage');
  const isPdi = codeIs(status, '2');
  const isRefugee = codeIs(status, '3');
  return {
    localHouseholdId: requiredText(household.localHouseholdId, 'menage.localHouseholdId'),
    numeroMenage: nonNegativeInteger(household.numeroMenage ?? section1.numeroMenageDocumentaire, 'menage.numeroMenage'),
    numeroEnregistrement: requiredText(section1.numeroEnregistrement ?? household.numeroEnregistrement, 'menage.numeroEnregistrement'),
    typeMenage: requiredText(section1.typeMenage, 'menage.typeMenage'),
    statutMenage: status,
    regionProvenanceMenage: nullableWhen(isPdi, section1.regionProvenanceMenage),
    provinceProvenanceMenage: nullableWhen(isPdi, section1.provinceProvenanceMenage),
    communeProvenanceMenage: nullableWhen(isPdi, section1.communeProvenanceMenage),
    localiteProvenanceMenage: nullableWhen(isPdi, section1.localiteProvenanceMenage),
    paysOrigineMenage: nullableWhen(isRefugee, section1.paysOrigineMenage),
    coordonneesGps: {
      longitude: toNumber(section1.longitude, 'menage.coordonneesGps.longitude'),
      latitude: toNumber(section1.latitude, 'menage.coordonneesGps.latitude'),
      precision: toNumber(section1.precision, 'menage.coordonneesGps.precision'),
    },
  };
};

const buildControl = (snapshot: SystematicPayloadSnapshot, partial: boolean) => {
  const {start, end, section2} = snapshot;
  if (!start && !partial) throw new SystematicPayloadBuildError('controle.debut est obligatoire.');
  const startData = start || {};
  const control: AnyRecord = {
    debut: {
      date: requiredText(startData.date, 'controle.debut.date'),
      heure: requiredText(startData.heure, 'controle.debut.heure'),
    },
    fin: end ? {
      date: requiredText(end.date, 'controle.fin.date'),
      heure: requiredText(end.heure, 'controle.fin.heure'),
    } : null,
    duree: end ? requiredText(end.duree, 'controle.duree') : null,
    qrcode: nullableText(startData.qrcode),
    repondant: {
      nomPrenom: requiredText(startData.nomPrenomRepondant, 'controle.repondant.nomPrenom'),
      lienAvecChefMenage: requiredText(startData.lienRepondantAvecLeCm, 'controle.repondant.lienAvecChefMenage'),
    },
    enqueteur: section2 ? {
      code: nullableText(section2.codeEnqueteur), nom: nullableText(section2.nomEnqueteur),
      prenom: nullableText(section2.prenomEnqueteur),
    } : null,
    controleur: section2 ? {
      code: nullableText(section2.codeControleur), nom: nullableText(section2.nomControleur),
      prenom: nullableText(section2.prenomControleur), contact: nullableText(section2.contactControleur),
    } : null,
    superviseur: null,
  };
  if (!partial) {
    if (!end) throw new SystematicPayloadBuildError('controle.fin est obligatoire.');
    if (!section2) throw new SystematicPayloadBuildError('controle enqueteur/controleur est obligatoire.');
    ['code', 'nom', 'prenom'].forEach(field => requiredText(control.enqueteur[field], `controle.enqueteur.${field}`));
  }
  return control;
};

const buildMember = (member: any) => {
  const p1 = member.partie1;
  const p2 = member.partie2;
  const age = nonNegativeInteger(p1.age, `membre ${member.numeroOrdre}.age`);
  const isMinor = age < 18;
  const isPdi = codeIs(p2.statut, '2');
  const isRefugee = codeIs(p2.statut, '3');
  const documentsApply = age >= 15;
  const referenceApplies = documentsApply && hasReferenceDocument(p2.listeDocIdentite);
  const educationApplies = age >= 3;
  const workApplies = age >= 15;
  const chronicApplies = codeIs(p2.maladieChronique, '1');
  return {
    numeroOrdre: nonNegativeInteger(member.numeroOrdre, 'membres[].numeroOrdre'),
    identificationDemographie: {
      nom: requiredText(p1.nom, 'membres[].nom'), prenom: requiredText(p1.prenom, 'membres[].prenom'),
      surnom: nullableText(p1.surnom), sexe: requiredText(p1.sexe, 'membres[].sexe'),
      dateNaissance: isoDate(p1.dateNaissance), age,
      ageEnMois: nonNegativeWholeMonths(p1.ageEnMois, 'membres[].ageEnMois'),
      telephone: nullableText(p1.telephone), telephoneRessource: nullableText(p1.telephoneRessource),
      presence: requiredText(p1.presence, 'membres[].presence'),
      vieContinue: requiredText(p1.vieContinue, 'membres[].vieContinue'),
      intentionRester: nullableWhen(codeIs(p1.vieContinue, '2'), p1.intentionRester),
      acteNaissance: requiredText(p1.acteNaissance, 'membres[].acteNaissance'),
      possedePermis: nullableWhen(age >= 18, p1.possedePermis),
    },
    identifiantsDocuments: {
      possedeWuri: nullableText(p1.possedeWuri),
      possederJustificatifWuri: nullableText(p1.possederJustificatifWuri),
      listeDocIdentite: nullableWhen(documentsApply, p2.listeDocIdentite),
      typeDocIdentite: nullableWhen(referenceApplies, p2.typeDocIdentite),
      referenceDocIdentite: nullableWhen(referenceApplies, p2.referenceDocIdentite),
      lieuDoc: nullableWhen(referenceApplies, p2.lieuDoc),
      dateDoc: referenceApplies ? nullableText(isoDate(p2.dateDoc)) : null,
      justificationActCnib: nullableText(p2.justificationActCnib),
    },
    menageEtStatut: {
      lienParenteAvecChefMenage: requiredText(p2.lienParenteAvecChefMenage, 'membres[].lienParenteAvecChefMenage'),
      repondant: requiredText(p2.repondant, 'membres[].repondant'),
      statut: requiredText(p2.statut, 'membres[].statut'),
      etatMatrimonial: nullableWhen(age >= 12, p2.etatMatrimonial),
      terrain: nullableWhen(member.numeroOrdre === '1', p2.terrain),
    },
    provenance: {
      regionProvenance: nullableWhen(isPdi, p2.regionProvenance),
      provinceProvenance: nullableWhen(isPdi, p2.provinceProvenance),
      communeProvenance: nullableWhen(isPdi, p2.communeProvenance),
      localiteProvenance: nullableWhen(isPdi, p2.localiteProvenance),
      paysOrigineRefugie: nullableWhen(isRefugee, p2.paysOrigineRefugie),
    },
    filiationProtection: {
      statutPereBiologique: nullableWhen(isMinor, p2.statutPereBiologique),
      statutMereBiologique: nullableWhen(isMinor, p2.statutMereBiologique),
      numeroOrdreMere: isMinor && codeIs(p2.statutMereBiologique, '1')
        ? toNullableInteger(p2.numeroOrdreMere, 'membres[].numeroOrdreMere') : null,
      numeroOrdreResponsable: isMinor && !codeIs(p2.statutMereBiologique, '1')
        ? toNullableInteger(p2.numeroOrdreResponsable, 'membres[].numeroOrdreResponsable') : null,
    },
    education: {
      lire: nullableWhen(educationApplies, p2.lire),
      frequenteAnneeEnCours: nullableWhen(educationApplies, p2.frequenteAnneeEnCours),
      plusHauteClasseAchevee: nullableWhen(educationApplies, p2.plusHauteClasseAchevee),
    },
    travail: {
      travail: nullableWhen(workApplies, p2.travail),
      categorieSocioPro: nullableWhen(workApplies, p2.categorieSocioPro),
      autreCategorieProfessionnelle: nullableWhen(workApplies, p2.autreCategorieProfessionnelle),
      brancheActivite: nullableWhen(workApplies, p2.brancheActivite),
      serviceOuProduitEmployeur: nullableWhen(workApplies, p2.serviceOuProduitEmployeur),
    },
    sante: {
      handicap: requiredText(p2.handicap, 'membres[].handicap'),
      maladieChronique: requiredText(p2.maladieChronique, 'membres[].maladieChronique'),
      listeMaladieChronique: nullableWhen(chronicApplies, p2.listeMaladieChronique),
    },
    photo: nullableText(p2.photo),
  };
};

const assetIntegers = (source: AnyRecord, mapping: Record<string, string>, prefix: string) =>
  Object.fromEntries(Object.entries(mapping).map(([target, origin]) =>
    [target, nonNegativeInteger(source[origin], `${prefix}.${target}`)],
  ));

const buildSections = (snapshot: SystematicPayloadSnapshot, preview = false) => {
  const s4 = snapshot.section4 || (preview ? {} : null);
  const s51 = snapshot.section5Part1 || (preview ? {} : null);
  const s52 = snapshot.section5Part2 || (preview ? {} : null);
  const s61 = snapshot.section6Part1 || (preview ? {} : null);
  const s62 = snapshot.section6Part2 || (preview ? {} : null);
  const s7 = snapshot.section7 || (preview ? {} : null);
  const s8 = snapshot.section8 || (preview ? {} : null);
  if (!s4 || !s51 || !s52 || !s61 || !s62 || !s7 || !s8) {
    throw new SystematicPayloadBuildError('Toutes les sections 4 à 8 sont obligatoires pour une collecte normale.');
  }
  const hasAnimals = codeIs(s52.possedeAnimaux, '1');
  const animal = (name: string) => hasAnimals ? nonNegativeInteger(s52[name], `sections.moyensExistence.elevage.${name}`) : null;
  return {
    logementEauAssainissement: {
      zoneResidence: requiredText(s4.zoneResidence, 'sections.logementEauAssainissement.zoneResidence'),
      typeLogementBatimentPrincipal: requiredText(s4.typeLogementBatimenePrincipal, 'sections.logementEauAssainissement.typeLogementBatimentPrincipal'),
      principalSourceEauSaisonSeche: requiredText(s4.principalSourceEauSaisonSeche, 'sections.logementEauAssainissement.principalSourceEauSaisonSeche'),
      principalSourceEauSaisonPluvieuse: requiredText(s4.principalSourceEauSaisonPluvieuse, 'sections.logementEauAssainissement.principalSourceEauSaisonPluvieuse'),
      accesEauPotableSaisonSeche: requiredText(s4.accessEauPotableSaisonSeche, 'sections.logementEauAssainissement.accesEauPotableSaisonSeche'),
      accesEauPotableSaisonPluvieuse: requiredText(s4.accessEauPotableSaisonPluvieuse, 'sections.logementEauAssainissement.accesEauPotableSaisonPluvieuse'),
      ordure: requiredText(s4.ordure, 'sections.logementEauAssainissement.ordure'),
      natureMurBatimentPrincipal: requiredText(s4.natureMurBatimentPrincipal, 'sections.logementEauAssainissement.natureMurBatimentPrincipal'),
      natureToitureBatimentPrincipal: requiredText(s4.natureToitureBatimentPrincipal, 'sections.logementEauAssainissement.natureToitureBatimentPrincipal'),
      natureSol: requiredText(s4.natureSol, 'sections.logementEauAssainissement.natureSol'),
      principalModeEclairage: requiredText(s4.principalModeEclairage, 'sections.logementEauAssainissement.principalModeEclairage'),
      typeAisance: requiredText(s4.typeAisance, 'sections.logementEauAssainissement.typeAisance'),
      statutOccupationLogement: requiredText(s4.statutOcupationLogement, 'sections.logementEauAssainissement.statutOccupationLogement'),
      sourceEnergieCuisine: requiredText(s4.sourceEnergieCuisine, 'sections.logementEauAssainissement.sourceEnergieCuisine'),
      nombrePiecesLogement: nonNegativeInteger(s4.nbPieceLogement, 'sections.logementEauAssainissement.nombrePiecesLogement'),
    },
    moyensExistence: {
      superficieTerrePossedee: toNumber(s51.superficieTerrePossedee, 'sections.moyensExistence.superficieTerrePossedee'),
      superficieExploitee: toNumber(s51.superficieExploite, 'sections.moyensExistence.superficieExploitee'),
      superficieVivriere: toNumber(s51.superficieVivriere, 'sections.moyensExistence.superficieVivriere'),
      superficieRente: toNumber(s51.superficieRente, 'sections.moyensExistence.superficieRente'),
      nombreRepasJour: nonNegativeInteger(s51.nbRepasJour, 'sections.moyensExistence.nombreRepasJour'),
      aideRecue: requiredText(s51.aideRecu, 'sections.moyensExistence.aideRecue'),
      origineAide: nullableWhen(codeIs(s51.aideRecu, '1'), s51.origineAide),
      elevage: {
        possedeAnimaux: requiredText(s52.possedeAnimaux, 'sections.moyensExistence.elevage.possedeAnimaux'),
        camelins: animal('camelins'), bovins: animal('bovins'), caprins: animal('caprins'),
        ovins: animal('ovins'), asins: animal('asins'), porcins: animal('porcins'),
        equins: animal('equins'), volailles: animal('volailles'), autres: animal('autres'),
        moutons: hasAnimals ? toNullableInteger(s52.mouton, 'sections.moyensExistence.elevage.moutons') : null,
        vaches: hasAnimals ? toNullableInteger(s52.vache, 'sections.moyensExistence.elevage.vaches') : null,
      },
    },
    possessionBiens: {
      biensProductifs: assetIntegers(s61, {
        tracteur:'tracteur', pulverisateur:'pulverisateur', multiculteur:'multiculteur', charrette:'charette',
        charrue:'charue', houeAsineEtoile:'houeAsineEtoile', animauxTrait:'animauxTraie', semoir:'semoir',
        groupeMotoPompe:'groupeMotoPompe', pompeManuelle:'pompeManuelle', petitEquipementAgricole:'petitEquipementAgricole',
        panneauxSolaires:'panneauxSolaires', brouette:'brouette', poussePousse:'poussePousse', camionnette:'camionnette',
        tricycleUtilitaire:'tricyleUtilitaire', refrigerateurCongelateur:'refrigerateurCongelateur',
        machineCoudre:'machineCoudre', machineLaver:'machineALaver',
      }, 'sections.possessionBiens.biensProductifs'),
      biensNonProductifs: {
        ...assetIntegers(s62, {
        automobile:'auto', moto:'moto', velo:'velo', television:'television', posteRadio:'posteRadio',
        climatiseur:'climatiseur', telephoneMobile:'telephoneMobil', cuisiniere:'cuisiniere', foyerAmeliore:'foyerAmeliore',
        matelas:'matelas', decodeur:'decodeur', plaqueSolaire:'plaqueSolaire', ventilateurBrasseur:'ventilateurBrasseur',
        microOnde:'microOnde',
        }, 'sections.possessionBiens.biensNonProductifs'),
        possedeOrdinateur: requiredText(
          s62.possedeOrdi,
          'sections.possessionBiens.biensNonProductifs.possedeOrdinateur',
        ),
      },
    },
    servicesSociaux: {
      satisfactionBesoinEducation: requiredText(s7.satisfactionBesionEducation, 'sections.servicesSociaux.satisfactionBesoinEducation'),
      raisonsEducation: nullableText(s7.raisonsEduction),
      satisfactionBesoinSante: requiredText(s7.satisfactionBesionSante, 'sections.servicesSociaux.satisfactionBesoinSante'),
      raisonsSante: nullableText(s7.raisonsSante),
      premierRecoursEnfants: nullableText(s7.premierRecoursEnfants),
      premierRecoursMembre: requiredText(s7.premierRecoursMembre, 'sections.servicesSociaux.premierRecoursMembre'),
      assuranceMaladie: requiredText(s7.assuranceMaladie, 'sections.servicesSociaux.assuranceMaladie'),
      mutuelleSante: requiredText(s7.mutuelleSante, 'sections.servicesSociaux.mutuelleSante'),
      nomMutuelleSante: nullableText(s7.nomMutuelleSante),
    },
    generalitesMenage: {observation: nullableText(s8.observation)},
  };
};

const buildCalculations = (snapshot: SystematicPayloadSnapshot, preview = false) => {
  const s52 = snapshot.section5Part2 || (preview ? {} : null)!;
  const s61 = snapshot.section6Part1 || (preview ? {} : null)!;
  const s62 = snapshot.section6Part2 || (preview ? {} : null)!;
  const s8 = snapshot.section8 || (preview ? {} : null)!;
  return {
    s5q9NombreAnimaux: nonNegativeInteger(s52.nbAnimaux, 'calculs.s5q9NombreAnimaux'),
    s6q1_21NombreBiensProductifs: nonNegativeInteger(s61.bienPro, 'calculs.s6q1_21NombreBiensProductifs'),
    s6q2_14NombreBiensNonProductifs: nonNegativeInteger(s62.bienNonPro, 'calculs.s6q2_14NombreBiensNonProductifs'),
    s8q1NombrePersonnesTravaillant: nonNegativeInteger(s8.personneTravail, 'calculs.s8q1NombrePersonnesTravaillant'),
    s8q2_1MoinsDe5Ans: nonNegativeInteger(s8.moinsDe5, 'calculs.s8q2_1MoinsDe5Ans'),
    s8q2_2De5A14Ans: nonNegativeInteger(s8.cinqAQuatorze, 'calculs.s8q2_2De5A14Ans'),
    s8q2_3De15A17Ans: nonNegativeInteger(s8.quinzeADixSept, 'calculs.s8q2_3De15A17Ans'),
    s8q2_4DixHuitAnsEtPlus: nonNegativeInteger(s8.dixHuitEtPlus, 'calculs.s8q2_4DixHuitAnsEtPlus'),
    s8q2_5De0A14Ans: nonNegativeInteger(s8.mineur, 'calculs.s8q2_5De0A14Ans'),
    s8q3_2TailleCollecte: nonNegativeInteger(s8.tailleCollecte, 'calculs.s8q3_2TailleCollecte'),
  };
};

const buildPreviewMembers = (snapshot: SystematicPayloadSnapshot) => {
  const detailsByOrder = new Map(
    (snapshot.section3Part2 || []).map(member => [String(member.numeroOrdre ?? ''), member]),
  );
  return (snapshot.section3Part1 || []).map(member => {
    const numeroOrdre = String(member.numeroOrdre ?? '');
    return {
      numeroOrdre,
      age: Number(member.age),
      partie1: member,
      partie2: detailsByOrder.get(numeroOrdre) || {},
    };
  });
};

export const validateSystematicCollectionPayload = (payload: AnyRecord): PayloadValidation => {
  const errors: string[] = [];
  if (payload?.versionContrat !== SYSTEMATIC_CONTRACT_VERSION) errors.push('versionContrat invalide.');
  if (!payload?.territoire) errors.push('territoire obligatoire.');
  ['idZdc', 'numeroZdc', 'codeLocalite', 'nomLocalite', 'codeCommune', 'nomCommune',
    'codeProvince', 'nomProvince', 'codeRegion', 'nomRegion', 'milieu'].forEach(field => {
    if (!text(payload?.territoire?.[field])) errors.push(`territoire.${field} obligatoire.`);
  });
  if (!payload?.concession?.localConcessionId) errors.push('localConcessionId obligatoire.');
  if (!Number.isInteger(payload?.concession?.numeroConcession) || Number(payload?.concession?.numeroConcession) < 0) {
    errors.push('numeroConcession doit être un entier positif ou nul.');
  }
  if (payload?.metadonneesCollecte?.statutPayload !== 'TERMINE') errors.push('statutPayload doit être TERMINE.');
  const forbidden: string[] = [];
  const visit = (value: any) => {
    if (!value || typeof value !== 'object') return;
    Object.entries(value).forEach(([key, child]) => {
      if (FORBIDDEN_PROPERTIES.has(key)) forbidden.push(key);
      visit(child);
    });
  };
  visit(payload);
  if (forbidden.length) errors.push(`Propriétés interdites : ${Array.from(new Set(forbidden)).join(', ')}.`);

  const early = payload?.finAnticipee;
  if (early?.motif === 'CONCESSION_NON_HABITEE') {
    if (early.etapeArret !== 'CONCESSION') errors.push('Etape de fin anticipée concession invalide.');
    if (!codeIs(payload.concession?.statutHabitation, '2')) errors.push('La concession doit être non habitée.');
    if (payload.menage !== null || payload.controle !== null || payload.sections !== null || payload.calculs !== null || payload.membres?.length !== 0) {
      errors.push('Une concession non habitée ne doit contenir ni ménage, contrôle, membre, section ou calcul.');
    }
  } else if (early?.motif === 'MENAGE_COLLECTIF') {
    if (early.etapeArret !== 'IDENTIFICATION_MENAGE') errors.push('Etape de fin anticipée ménage collectif invalide.');
    if (!payload.menage?.localHouseholdId || !codeIs(payload.menage?.typeMenage, '2')) errors.push('Ménage collectif invalide.');
    if (!payload.controle) errors.push('Contrôle partiel du ménage collectif obligatoire.');
    if (payload.sections !== null || payload.calculs !== null || payload.membres?.length !== 0) errors.push('Un ménage collectif ne doit contenir ni membre, section ou calcul.');
  } else if (early === null) {
    if (!payload.menage?.localHouseholdId || !payload.menage?.numeroEnregistrement || !Number.isInteger(payload.menage?.numeroMenage)) errors.push('Ménage normal incomplet.');
    ['longitude', 'latitude', 'precision'].forEach(field => {
      if (typeof payload.menage?.coordonneesGps?.[field] !== 'number' ||
          !Number.isFinite(payload.menage.coordonneesGps[field])) errors.push(`GPS ${field} invalide.`);
    });
    if (codeIs(payload.menage?.statutMenage, '2') &&
        ['regionProvenanceMenage', 'provinceProvenanceMenage', 'communeProvenanceMenage', 'localiteProvenanceMenage']
          .some(field => !text(payload.menage[field]))) errors.push('Provenance du ménage PDI incomplète.');
    if (codeIs(payload.menage?.statutMenage, '3') && !text(payload.menage?.paysOrigineMenage)) {
      errors.push('Pays d’origine du ménage réfugié obligatoire.');
    }
    if (!payload.controle?.debut || !payload.controle?.fin || !payload.controle?.duree) errors.push('Contrôle complet obligatoire.');
    if (!Array.isArray(payload.membres) || payload.membres.length < 1) errors.push('Au moins un membre est obligatoire.');
    if (!payload.sections || !payload.calculs) errors.push('Sections et calculs obligatoires.');
    if (payload.calculs) {
      Object.entries(payload.calculs).forEach(([key, value]) => {
        if (!Number.isInteger(value) || Number(value) < 0) errors.push(`${key} doit être un entier positif ou nul.`);
      });
      if (payload.calculs.s8q2_5De0A14Ans !== payload.calculs.s8q2_1MoinsDe5Ans + payload.calculs.s8q2_2De5A14Ans) errors.push('S8Q2_5 incohérent.');
      if (payload.calculs.s8q3_2TailleCollecte !== payload.membres.length) errors.push('Taille collecte incohérente.');
    }
  } else {
    errors.push('finAnticipee invalide.');
  }
  return {valid: errors.length === 0, errors};
};

export type SystematicPayloadBuildOptions = {
  /** Development-only contract preview. Sending must always use the strict default. */
  preview?: boolean;
  /** Receives conversion and mandatory-field issues without adding them to the JSON contract. */
  previewIssues?: string[];
};

const buildSystematicCollectionPayloadInternal = (
  snapshot: SystematicPayloadSnapshot,
  options: SystematicPayloadBuildOptions = {},
) => {
  if (!snapshot.completed && !options.preview) {
    throw new SystematicPayloadBuildError('Le parcours métier n’est pas terminé.');
  }
  const territoire = buildTerritory(snapshot);
  const concession = buildConcession(snapshot.concession);
  const metadata = {origine: 'MOBILE', modeCollecte: 'SYSTEMATIQUE', statutPayload: 'TERMINE'};
  const nonHabitee = codeIs(concession.statutHabitation, '2');
  if (nonHabitee) {
    const payload = {
      versionContrat: SYSTEMATIC_CONTRACT_VERSION,
      finAnticipee: {motif: 'CONCESSION_NON_HABITEE', etapeArret: 'CONCESSION'},
      territoire, concession, menage: null, controle: null, membres: [], sections: null,
      calculs: null, metadonneesCollecte: metadata,
    };
    const validation = validateSystematicCollectionPayload(payload);
    if (!validation.valid && !options.preview) throw new SystematicPayloadBuildError(validation.errors);
    return payload;
  }
  if ((!snapshot.household || !snapshot.section1) && !options.preview) {
    throw new SystematicPayloadBuildError('Ménage et Section 1 obligatoires.');
  }
  const menage = buildHousehold(snapshot.household || {}, snapshot.section1 || {});
  const collective = codeIs(menage.typeMenage, '2');
  if (collective) {
    const payload = {
      versionContrat: SYSTEMATIC_CONTRACT_VERSION,
      finAnticipee: {motif: 'MENAGE_COLLECTIF', etapeArret: 'IDENTIFICATION_MENAGE'},
      territoire, concession, menage, controle: buildControl(snapshot, true), membres: [],
      sections: null, calculs: null, metadonneesCollecte: metadata,
    };
    const validation = validateSystematicCollectionPayload(payload);
    if (!validation.valid && !options.preview) throw new SystematicPayloadBuildError(validation.errors);
    return payload;
  }

  const memberValidation = validateHouseholdMembersData(snapshot.section3Part1 || [], snapshot.section3Part2 || []);
  if (!memberValidation.valid && !options.preview) throw new SystematicPayloadBuildError(memberValidation.errors);
  if (options.preview) options.previewIssues?.push(...memberValidation.errors);
  const memberSources = options.preview ? buildPreviewMembers(snapshot) : memberValidation.members;
  const membres = memberSources.map(buildMember);
  const payload = {
    versionContrat: SYSTEMATIC_CONTRACT_VERSION, finAnticipee: null,
    territoire, concession, menage, controle: buildControl(snapshot, Boolean(options.preview)), membres,
    sections: buildSections(snapshot, Boolean(options.preview)),
    calculs: buildCalculations(snapshot, Boolean(options.preview)),
    metadonneesCollecte: metadata,
  };
  const validation = validateSystematicCollectionPayload(payload);
  if (!validation.valid && !options.preview) throw new SystematicPayloadBuildError(validation.errors);
  return payload;
};

export const buildSystematicCollectionPayload = (
  snapshot: SystematicPayloadSnapshot,
  options: SystematicPayloadBuildOptions = {},
) => {
  const previousPreviewIssues = activePreviewIssues;
  activePreviewIssues = options.preview ? (options.previewIssues || []) : null;
  try {
    return buildSystematicCollectionPayloadInternal(snapshot, options);
  } finally {
    activePreviewIssues = previousPreviewIssues;
  }
};

const plain = (value: any) => value ? JSON.parse(JSON.stringify(value)) : null;
const first = (realm: any, name: string, householdId: string) =>
  plain(realm.objects(name).filtered('numeroMenage == $0', householdId)[0]);

export const buildSystematicCollectionPayloadFromRealm = (
  realm: any,
  ids: {localHouseholdId?: string; localConcessionId?: string},
  options: SystematicPayloadBuildOptions = {},
) => {
  const household = ids.localHouseholdId
    ? plain(realm.objectForPrimaryKey('menages', ids.localHouseholdId)) : null;
  const concessionId = ids.localConcessionId || household?.localConcessionId;
  const concession = concessionId ? plain(realm.objectForPrimaryKey('concessions', concessionId)) : null;
  if (!concession) throw new SystematicPayloadBuildError('Concession introuvable.');
  const householdId = household?.localHouseholdId;
  const locality = plain(realm.objects('localites').filtered('idZdc == $0', household?.idZdc || concession.idZdc)[0]);
  const completed = household
    ? realm.objects('menage_enquete').filtered('code == $0', householdId).length > 0
    : codeIs(concession.statutHabitation, '2');
  const snapshot: SystematicPayloadSnapshot = {
    household, concession, locality, completed,
    section1: householdId ? first(realm, 'section1', householdId) : null,
    section2: householdId ? first(realm, 'section2', householdId) : null,
    section3Part1: householdId ? Array.from(realm.objects('section3_1').filtered('numeroMenage == $0', householdId)).map(plain) : [],
    section3Part2: householdId ? Array.from(realm.objects('section3_2').filtered('numeroMenage == $0', householdId)).map(plain) : [],
    section4: householdId ? first(realm, 'section4', householdId) : null,
    section5Part1: householdId ? first(realm, 'section5_1', householdId) : null,
    section5Part2: householdId ? first(realm, 'section5_2', householdId) : null,
    section6Part1: householdId ? first(realm, 'section6_1', householdId) : null,
    section6Part2: householdId ? first(realm, 'section6_2', householdId) : null,
    section7: householdId ? first(realm, 'section7', householdId) : null,
    section8: householdId ? first(realm, 'section8', householdId) : null,
    start: householdId ? first(realm, 'date_debut', householdId) : null,
    end: householdId ? first(realm, 'date_fin', householdId) : null,
  };
  return buildSystematicCollectionPayload(snapshot, options);
};
