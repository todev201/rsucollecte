jest.mock('realm', () => ({__esModule: true, default: {}}));
jest.mock('../utilities', () => ({getRealmKey2: jest.fn()}));

import {
  buildSystematicCollectionPayload,
  createSystematicCollectionContractTemplate,
  SystematicPayloadBuildError,
  validateSystematicCollectionPayload,
} from '../systematicCollectionPayload';

const zeros = (names: string[]) => Object.fromEntries(names.map(name => [name, '0']));

const memberPart1 = (overrides: Record<string, any> = {}) => ({
  numeroOrdre:'1', nom:'DOE', prenom:'ALICE', surnom:'', sexe:'2#Féminin',
  dateNaissance:'01-01-1990', age:'36', ageEnMois:'432', telephone:'70000001',
  telephoneRessource:'70000002', presence:'1#Présent vu', vieContinue:'1#Oui',
  intentionRester:'', acteNaissance:'1#Oui', possedePermis:'1#Oui',
  possedeWuri:'2#Non', possederJustificatifWuri:'', ...overrides,
});

const memberPart2 = (overrides: Record<string, any> = {}) => ({
  numeroOrdre:'1', listeDocIdentite:'6#Aucun', typeDocIdentite:'', referenceDocIdentite:'',
  lieuDoc:'', dateDoc:'', justificationActCnib:'', lienParenteAvecChefMenage:'1#Chef de ménage',
  repondant:'1#Oui', statut:'1#Résident', etatMatrimonial:'1#Marié', terrain:'2#Non',
  regionProvenance:'', provinceProvenance:'', communeProvenance:'', localiteProvenance:'',
  paysOrigineRefugie:'', statutPereBiologique:'', statutMereBiologique:'', numeroOrdreMere:'',
  numeroOrdreResponsable:'', lire:'1#Oui', frequenteAnneeEnCours:'2#Non',
  plusHauteClasseAchevee:'16#CM2', travail:'3#Non', categorieSocioPro:'11#Retraité',
  autreCategorieProfessionnelle:'', brancheActivite:'', serviceOuProduitEmployeur:'',
  handicap:'1#Aucun handicap', maladieChronique:'2#Non', listeMaladieChronique:'', photo:'',
  ...overrides,
});

const section4 = {
  zoneResidence:'1#Lotie', typeLogementBatimenePrincipal:'1#Maison',
  principalSourceEauSaisonSeche:'4#Forage', principalSourceEauSaisonPluvieuse:'4#Forage',
  accessEauPotableSaisonSeche:'1#Oui', accessEauPotableSaisonPluvieuse:'1#Oui',
  ordure:'1#Collecte', natureMurBatimentPrincipal:'1#Dur', natureToitureBatimentPrincipal:'1#Tôle',
  natureSol:'1#Ciment', principalModeEclairage:'1#Réseau', typeAisance:'1#Latrine',
  statutOcupationLogement:'1#Propriétaire', sourceEnergieCuisine:'1#Bois', nbPieceLogement:'3',
};

const productiveNames = ['tracteur','pulverisateur','multiculteur','charette','charue','houeAsineEtoile',
  'animauxTraie','semoir','groupeMotoPompe','pompeManuelle','petitEquipementAgricole','panneauxSolaires',
  'brouette','poussePousse','camionnette','tricyleUtilitaire','refrigerateurCongelateur','machineCoudre','machineALaver'];
const nonProductiveNames = ['auto','moto','velo','television','posteRadio','climatiseur','telephoneMobil',
  'cuisiniere','foyerAmeliore','matelas','decodeur','plaqueSolaire','ventilateurBrasseur','microOnde','possedeOrdi'];

const normalSnapshot = (overrides: Record<string, any> = {}) => ({
  completed:true,
  household:{localHouseholdId:'LOCAL-HOUSE-1', localConcessionId:'LOCAL-CONC-1', numeroMenage:1,
    numeroEnregistrement:'010101', idZdc:'ZD-1', numeroZdc:'001', numeroZc:'01', codeLocalite:'LOC-1'},
  concession:{localConcessionId:'LOCAL-CONC-1', numeroConcession:'2', statutHabitation:'1#Habité',
    situationGeographique:'Centre', idZdc:'ZD-1', numeroZdc:'001', codeLocalite:'LOC-1'},
  locality:{idZdc:'ZD-1', numeroZdc:'001', numeroZc:'01', codeLocalite:'LOC-1',
    libelleLocalite:'Ouagadougou', codeCommune:'COM-1', nomCommune:'Ouagadougou',
    codeProvince:'PROV-1', nomProvince:'Kadiogo', codeRegion:'REG-1', nomRegion:'Centre', milieuResidence:'1#Urbain'},
  section1:{numeroMenageDocumentaire:'1', numeroEnregistrement:'010101', typeMenage:'1#Ménage ordinaire',
    statutMenage:'1#Résident', longitude:'-1,5', latitude:'12.3', precision:'4.5', localite:'Ouagadougou',
    quartier:'Secteur 1', zoneDenombrement:'ZD ancienne', regionProvenanceMenage:'X', paysOrigineMenage:'Y'},
  section2:{codeEnqueteur:'E1', nomEnqueteur:'DOE', prenomEnqueteur:'JO', codeControleur:'C1',
    nomControleur:'CTRL', prenomControleur:'UN', contactControleur:'70000000'},
  section3Part1:[memberPart1()], section3Part2:[memberPart2()], section4,
  section5Part1:{superficieTerrePossedee:'1,5', superficieExploite:'1', superficieVivriere:'0.5',
    superficieRente:'0', nbRepasJour:'2', aideRecu:'2#Non', origineAide:'ancienne'},
  section5Part2:{possedeAnimaux:'2#Non', nbAnimaux:'0', camelins:'', bovins:'', caprins:'', ovins:'',
    asins:'', porcins:'', equins:'', volailles:'', autres:'', mouton:'', vache:''},
  section6Part1:{...zeros(productiveNames), bienPro:'0'},
  section6Part2:{...zeros(nonProductiveNames), bienNonPro:'0'},
  section7:{satisfactionBesionEducation:'1#Oui', raisonsEduction:'', satisfactionBesionSante:'1#Oui',
    raisonsSante:'', premierRecoursEnfants:'', premierRecoursMembre:'1#CSPS', assuranceMaladie:'2#Non',
    mutuelleSante:'2#Non', nomMutuelleSante:''},
  section8:{personneTravail:'0', mineur:'0', moinsDe5:'0', cinqAQuatorze:'0', quinzeADixSept:'0',
    dixHuitEtPlus:'1', tailleCollecte:'1', observation:''},
  start:{date:'2026-11-04', heure:'08:00:00', qrcode:'', nomPrenomRepondant:'ALICE DOE',
    lienRepondantAvecLeCm:'1#Chef'},
  end:{date:'2026-11-04', heure:'09:00:00', duree:'01:00:00'},
  ...overrides,
});

describe('systematic collection payload V1', () => {
  it('exposes a complete backend contract template independently from collected values', () => {
    const contract:any = createSystematicCollectionContractTemplate();
    expect(contract.versionContrat).toBe('collecte-systematique-1.0');
    expect(contract.territoire.codeRegion).toBeNull();
    expect(contract.menage.coordonneesGps.longitude).toBeNull();
    expect(contract.membres[0].identificationDemographie.ageEnMois).toBeNull();
    expect(contract.membres[0].travail.autreCategorieProfessionnelle).toBeNull();
    expect(contract.sections.logementEauAssainissement.accesEauPotableSaisonSeche).toBeNull();
    expect(contract.sections.possessionBiens.biensProductifs.tracteur).toBeNull();
    expect(contract.calculs.s8q3_2TailleCollecte).toBeNull();
    expect(contract.finAnticipee).toEqual({motif:null, etapeArret:null});
  });

  it('keeps every property produced by a valid payload in the contract template', () => {
    const paths = (value:any, prefix = ''):string[] => {
      if (value === null || typeof value !== 'object') return [prefix];
      const entries = Array.isArray(value)
        ? value.map((child:any) => ['[]', child])
        : Object.entries(value);
      return [prefix, ...entries.flatMap(([key, child]:any) =>
        paths(child, prefix ? `${prefix}.${key}` : key),
      )];
    };
    const contractPaths = new Set(paths(createSystematicCollectionContractTemplate()));
    const payloadPaths = paths(buildSystematicCollectionPayload(normalSnapshot()));
    expect(payloadPaths.filter(path => !contractPaths.has(path))).toEqual([]);
  });

  it('builds and validates a complete resident collection', () => {
    const payload:any = buildSystematicCollectionPayload(normalSnapshot());
    expect(validateSystematicCollectionPayload(payload)).toEqual({valid:true, errors:[]});
    expect(payload.versionContrat).toBe('collecte-systematique-1.0');
  });

  it('keeps only Burkina provenance for a PDI household', () => {
    const base:any = normalSnapshot();
    base.section1 = {...base.section1, statutMenage:'2#PDI', regionProvenanceMenage:'R',
      provinceProvenanceMenage:'P', communeProvenanceMenage:'C', localiteProvenanceMenage:'L', paysOrigineMenage:'Mali'};
    const payload:any = buildSystematicCollectionPayload(base);
    expect(payload.menage.regionProvenanceMenage).toBe('R');
    expect(payload.menage.paysOrigineMenage).toBeNull();
  });

  it('keeps only country provenance for a refugee household', () => {
    const base:any = normalSnapshot();
    base.section1 = {...base.section1, statutMenage:'3#Réfugié', regionProvenanceMenage:'R', paysOrigineMenage:'Mali'};
    const payload:any = buildSystematicCollectionPayload(base);
    expect(payload.menage.regionProvenanceMenage).toBeNull();
    expect(payload.menage.paysOrigineMenage).toBe('Mali');
  });

  it('builds a non inhabited concession without a fake household', () => {
    const base:any = normalSnapshot({household:null, section1:null, section2:null, start:null, end:null,
      section3Part1:[], section3Part2:[], section4:null, section5Part1:null, section5Part2:null,
      section6Part1:null, section6Part2:null, section7:null, section8:null});
    base.concession = {...base.concession, statutHabitation:'2#Non habité'};
    const payload:any = buildSystematicCollectionPayload(base);
    expect(payload.finAnticipee.motif).toBe('CONCESSION_NON_HABITEE');
    expect(payload.menage).toBeNull();
    expect(payload.membres).toEqual([]);
    expect(payload.metadonneesCollecte.statutPayload).toBe('TERMINE');
  });

  it('builds a collective household without a fake member', () => {
    const base:any = normalSnapshot();
    base.section1 = {...base.section1, typeMenage:'2#Ménage collectif'};
    base.section3Part1=[]; base.section3Part2=[]; base.section4=null; base.section5Part1=null;
    base.section5Part2=null; base.section6Part1=null; base.section6Part2=null; base.section7=null; base.section8=null;
    base.end=null;
    const payload:any = buildSystematicCollectionPayload(base);
    expect(payload.finAnticipee.motif).toBe('MENAGE_COLLECTIF');
    expect(payload.membres).toEqual([]);
    expect(payload.sections).toBeNull();
    expect(payload.controle.fin).toBeNull();
  });

  it('normalizes integer and decimal string values', () => {
    const payload:any = buildSystematicCollectionPayload(normalSnapshot());
    expect(payload.concession.numeroConcession).toBe(2);
    expect(payload.membres[0].identificationDemographie.age).toBe(36);
    expect(payload.menage.coordonneesGps.longitude).toBe(-1.5);
    expect(payload.sections.moyensExistence.superficieTerrePossedee).toBe(1.5);
  });

  it('keeps the computer ownership answer as a questionnaire modality', () => {
    const base:any = normalSnapshot();
    base.section6Part2 = {...base.section6Part2, possedeOrdi:'1#Oui'};
    const payload:any = buildSystematicCollectionPayload(base);
    expect(
      payload.sections.possessionBiens.biensNonProductifs.possedeOrdinateur,
    ).toBe('1#Oui');
  });

  it('normalizes legacy decimal age in months to completed whole months', () => {
    const base:any = normalSnapshot();
    base.section3Part1 = [memberPart1({ageEnMois:'432.9'})];
    expect(
      (buildSystematicCollectionPayload(base) as any)
        .membres[0].identificationDemographie.ageEnMois,
    ).toBe(432);
  });

  it('keeps the preview readable when age in months and GPS are missing', () => {
    const base:any = normalSnapshot({completed:false});
    base.section1 = {...base.section1, longitude:''};
    base.section3Part1 = [memberPart1({ageEnMois:''})];
    const issues:string[] = [];
    const preview:any = buildSystematicCollectionPayload(base, {
      preview:true,
      previewIssues:issues,
    });
    expect(preview.menage.coordonneesGps.longitude).toBeNull();
    expect(preview.membres[0].identificationDemographie.ageEnMois).toBeNull();
    expect(issues.join(' ')).toContain('coordonneesGps.longitude');
    expect(issues.join(' ')).toContain('ageEnMois');
  });

  it('rejects an invalid mandatory numeric conversion', () => {
    const base:any = normalSnapshot(); base.concession.numeroConcession='ABC';
    expect(() => buildSystematicCollectionPayload(base)).toThrow(SystematicPayloadBuildError);
  });

  it('writes null for non applicable values', () => {
    const payload:any = buildSystematicCollectionPayload(normalSnapshot());
    expect(payload.menage.regionProvenanceMenage).toBeNull();
    expect(payload.membres[0].identificationDemographie.intentionRester).toBeNull();
    expect(payload.sections.moyensExistence.elevage.camelins).toBeNull();
  });

  it('rejects an incoherent S8Q2_5 calculation', () => {
    const base:any = normalSnapshot(); base.section8={...base.section8, mineur:'1'};
    expect(() => buildSystematicCollectionPayload(base)).toThrow('S8Q2_5 incohérent');
  });

  it('rejects a collection size different from member count', () => {
    const base:any = normalSnapshot(); base.section8={...base.section8, tailleCollecte:'2'};
    expect(() => buildSystematicCollectionPayload(base)).toThrow('Taille collecte incohérente');
  });

  it('excludes all forbidden historical and credential properties', () => {
    const payload:any = buildSystematicCollectionPayload(normalSnapshot());
    const json=JSON.stringify(payload);
    ['password','username','codeMenage','tailleMenagePi','nomChefPre','personnesQuiTravail',
      'enfantsZeroQuatorze','numeroCoupon','dateCreation'].forEach(name => expect(json).not.toContain(`"${name}"`));
  });

  it('preserves stable household and concession identifiers', () => {
    const payload:any = buildSystematicCollectionPayload(normalSnapshot());
    expect(payload.menage.localHouseholdId).toBe('LOCAL-HOUSE-1');
    expect(payload.concession.localConcessionId).toBe('LOCAL-CONC-1');
  });

  it('always sets supervisor to null', () => {
    expect((buildSystematicCollectionPayload(normalSnapshot()) as any).controle.superviseur).toBeNull();
  });

  it('keeps photo null when Realm has no exploitable photo', () => {
    expect((buildSystematicCollectionPayload(normalSnapshot()) as any).membres[0].photo).toBeNull();
  });

  it('rejects a standalone payload without localHouseholdId', () => {
    const payload:any=buildSystematicCollectionPayload(normalSnapshot());
    payload.menage.localHouseholdId='';
    expect(validateSystematicCollectionPayload(payload).valid).toBe(false);
  });

  it('rejects a standalone payload without localConcessionId', () => {
    const payload:any=buildSystematicCollectionPayload(normalSnapshot());
    payload.concession.localConcessionId='';
    expect(validateSystematicCollectionPayload(payload).errors.join(' ')).toContain('localConcessionId');
  });

  it('rejects an invalid non inhabited early-exit shape', () => {
    const base:any = normalSnapshot({household:null, section1:null, section2:null, start:null, end:null});
    base.concession={...base.concession,statutHabitation:'2#Non habité'};
    const payload:any=buildSystematicCollectionPayload(base);
    payload.membres=[{numeroOrdre:1}];
    expect(validateSystematicCollectionPayload(payload).valid).toBe(false);
  });

  it('uses concession identity as the stable key for an uninhabited concession', () => {
    const base:any = normalSnapshot({household:null, section1:null, section2:null, start:null, end:null});
    base.concession={...base.concession,statutHabitation:'2#Non habité'};
    const payload:any=buildSystematicCollectionPayload(base);
    expect(payload.concession.localConcessionId).toBe('LOCAL-CONC-1');
  });

  it('rejects an unfinished normal collection', () => {
    expect(() => buildSystematicCollectionPayload(normalSnapshot({completed:false}))).toThrow('n’est pas terminé');
  });

  it('allows an explicit contract preview without weakening the strict build', () => {
    const unfinished = normalSnapshot({completed:false, section2:null});
    expect(() => buildSystematicCollectionPayload(unfinished)).toThrow();
    expect(() => buildSystematicCollectionPayload({...unfinished, completed:true})).toThrow(
      'controle enqueteur/controleur',
    );

    const preview:any = buildSystematicCollectionPayload(unfinished, {preview:true});
    expect(preview.versionContrat).toBe('collecte-systematique-1.0');
    expect(preview.controle.enqueteur).toBeNull();
    expect(preview.controle.controleur).toBeNull();
    expect(validateSystematicCollectionPayload(preview)).toEqual({valid:true, errors:[]});
  });

  it('rejects a normal collection without complete sections', () => {
    expect(() => buildSystematicCollectionPayload(normalSnapshot({section7:null}))).toThrow('sections 4 à 8');
  });

  it('rejects a normal collection without a valid member', () => {
    expect(() => buildSystematicCollectionPayload(normalSnapshot({section3Part1:[],section3Part2:[]}))).toThrow('Ajoutez au moins un membre');
  });
});
