import Realm from 'realm';
import {getRealmKey2} from './utilities';
import {computeDemographicAggregates} from './householdCalculations';

export type ValidHouseholdMember = {
  numeroOrdre: string;
  age: number;
  partie1: any;
  partie2: any;
};

export type HouseholdMemberValidation = {
  valid: boolean;
  memberCount: number;
  completeMemberCount: number;
  hasHead: boolean;
  incompleteMembers: string[];
  errors: string[];
  members: ValidHouseholdMember[];
};

const hasValue = (value: unknown) =>
  value !== null && value !== undefined && String(value).trim().length > 0;

export const validateHouseholdMembersInRealm = (
  realm: Realm,
  numeroMenage: string,
): HouseholdMemberValidation => {
  const part1 = Array.from(
    realm.objects<any>('section3_1').filtered('numeroMenage == $0', numeroMenage),
  ).map(member => JSON.parse(JSON.stringify(member)));
  const part2 = Array.from(
    realm.objects<any>('section3_2').filtered('numeroMenage == $0', numeroMenage),
  ).map(member => JSON.parse(JSON.stringify(member)));
  const part2ByOrder = new Map(part2.map(member => [String(member.numeroOrdre), member]));
  const incompleteMembers: string[] = [];
  const members: ValidHouseholdMember[] = [];
  const memberErrors: string[] = [];

  part1.forEach(member => {
    const numeroOrdre = String(member.numeroOrdre ?? '');
    const details = part2ByOrder.get(numeroOrdre);
    const age = Number(member.age);
    const part1Complete =
      hasValue(numeroOrdre) &&
      hasValue(member.nom) &&
      hasValue(member.prenom) &&
      hasValue(member.sexe) &&
      hasValue(member.dateNaissance) &&
      Number.isFinite(age) &&
      age >= 0;
    const missing: string[] = [];
    if (!part1Complete) missing.push('identification démographique incomplète');
    if (!details) {
      missing.push('deuxième partie non renseignée');
    } else {
      if (!hasValue(details.lienParenteAvecChefMenage)) missing.push('lien avec le chef non renseigné');
      if (!hasValue(details.statut)) missing.push('statut du membre non renseigné');
      if (!hasValue(details.handicap)) missing.push('handicap non renseigné');
      if (!hasValue(details.maladieChronique)) missing.push('maladie chronique non renseignée');
      if (numeroOrdre === '1' && !hasValue(details.terrain)) missing.push('terrain non bâti non renseigné');
      if (age >= 12 && !hasValue(details.etatMatrimonial)) missing.push('statut matrimonial non renseigné');
      if (age >= 15 && !hasValue(details.listeDocIdentite)) missing.push("document d'identité non renseigné");
      if (age >= 15 && !hasValue(details.travail)) missing.push('situation de travail non renseignée');
      if (age >= 3 && !hasValue(details.lire)) missing.push('lecture/écriture non renseignée');
      if (age >= 3 && !hasValue(details.frequenteAnneeEnCours)) missing.push('fréquentation scolaire non renseignée');
      if (age >= 3 && !hasValue(details.plusHauteClasseAchevee)) missing.push('niveau scolaire non renseigné');
      if (age < 18 && !hasValue(details.statutPereBiologique)) missing.push('situation du père non renseignée');
      if (age < 18 && !hasValue(details.statutMereBiologique)) missing.push('situation de la mère non renseignée');
      if (String(details.statut).startsWith('2#')) {
        if (!hasValue(details.regionProvenance)) missing.push('région de provenance PDI non renseignée');
        if (!hasValue(details.provinceProvenance)) missing.push('province de provenance PDI non renseignée');
        if (!hasValue(details.communeProvenance)) missing.push('commune de provenance PDI non renseignée');
        if (!hasValue(details.localiteProvenance)) missing.push('localité de provenance PDI non renseignée');
      }
      if (String(details.statut).startsWith('3#') && !hasValue(details.paysOrigineRefugie)) {
        missing.push("pays d'origine du réfugié non renseigné");
      }
      if (['1#Oui-salarié', '2#Oui-non salarié', '3#Non'].includes(details.travail) &&
          !hasValue(details.categorieSocioPro)) {
        missing.push('catégorie professionnelle non renseignée');
      }
      const categoryLabel=String(details.categorieSocioPro || '').split('#')[1]?.trim().toLowerCase()
      if (categoryLabel?.startsWith('autre') && !hasValue(details.autreCategorieProfessionnelle)) {
        missing.push('autre catégorie professionnelle non précisée');
      }
      if (details.travail === '1#Oui-salarié' && !hasValue(details.serviceOuProduitEmployeur)) {
        missing.push("produit ou service de l'employeur non renseigné");
      }
      if (details.travail === '2#Oui-non salarié' &&
          !hasValue(details.brancheActivite) && !hasValue(details.serviceOuProduitEmployeur)) {
        missing.push("branche d'activité non renseignée");
      }
    }
    const part2Complete = !!details && missing.length === 0;

    if (!part1Complete || !part2Complete) {
      incompleteMembers.push(numeroOrdre || '?');
      missing.forEach(message => memberErrors.push(`Membre ${numeroOrdre || '?'} : ${message}`));
      return;
    }

    members.push({numeroOrdre, age, partie1: member, partie2: details});
  });

  // Une partie 2 orpheline révèle également un membre temporaire/incohérent.
  part2.forEach(member => {
    const order = String(member.numeroOrdre ?? '');
    if (!part1.some(item => String(item.numeroOrdre) === order) && !incompleteMembers.includes(order)) {
      incompleteMembers.push(order || '?');
    }
  });

  const head = members.find(member => member.numeroOrdre === '1');
  const hasHead = !!head && head.partie2.lienParenteAvecChefMenage === '1#Chef de ménage';
  const representativeCount=part2.filter(member=>member.repondant==='1#Oui').length;
  const errors: string[] = [];
  if (part1.length === 0) errors.push('Ajoutez au moins un membre au ménage.');
  if (!hasHead) errors.push('Le membre n° 1 doit exister et être déclaré chef de ménage.');
  if (incompleteMembers.length > 0) {
    errors.push(`Complétez les membres suivants : ${incompleteMembers.join(', ')}.`);
    errors.push(...memberErrors);
  }
  if(representativeCount>1) errors.push('Un seul représentant du ménage est autorisé.');

  return {
    valid: part1.length > 0 && hasHead && representativeCount<=1 && incompleteMembers.length === 0 && members.length === part1.length,
    memberCount: part1.length,
    completeMemberCount: members.length,
    hasHead,
    incompleteMembers,
    errors,
    members,
  };
};

export const validateHouseholdMembers = async (
  numeroMenage: string,
): Promise<HouseholdMemberValidation> => {
  const key: any = await getRealmKey2();
  const realm = await Realm.open({
    path: 'rsucollecte.realm',
    encryptionKey: new Uint8Array(key),
  });
  try {
    return validateHouseholdMembersInRealm(realm, numeroMenage);
  } finally {
    realm.close();
  }
};

export const getHouseholdMemberAggregates = computeDemographicAggregates;
