
import 'react-native-get-random-values';
import CryptoJS from "crypto-js";
import { Alert } from "react-native";
import Realm from "realm";
import Config from "react-native-config";
import { useNavigation } from "@react-navigation/native";
//import * as Keychain from "react-native-keychain";
import { Buffer } from "buffer";
//import 'react-native-get-random-values';
import { getSecrets } from "./secret";
// Clé secrète (change-la et garde-la secrète)
import SInfo from 'react-native-sensitive-info';
import { useEffect, useState } from 'react';
import {normalizeSystematicLocalities} from './systematicAssignments';

const SINFO_OPTIONS = {
  sharedPreferencesName: 'RSUCollecte', // Android
  keychainService: 'realm-key',              // iOS
};

export const REALM_SCHEMA_VERSION = 8;

export const HOUSEHOLD_SOURCES = {
  LOCAL: 'LOCAL',
  SERVEUR: 'SERVEUR',
} as const;

export const HOUSEHOLD_LOCAL_STATUSES = {
  BROUILLON: 'BROUILLON',
  EN_COURS: 'EN_COURS',
  TERMINE: 'TERMINE',
  EN_ATTENTE_ENVOI: 'EN_ATTENTE_ENVOI',
  ERREUR_ENVOI: 'ERREUR_ENVOI',
  ENVOYE: 'ENVOYE',
} as const;

export type HouseholdSource =
  typeof HOUSEHOLD_SOURCES[keyof typeof HOUSEHOLD_SOURCES];

export type HouseholdLocalStatus =
  typeof HOUSEHOLD_LOCAL_STATUSES[keyof typeof HOUSEHOLD_LOCAL_STATUSES];

export interface HouseholdContextValue {
  code: string;
  localHouseholdId: string;
  codeLocalite: string;
  idZdc: string;
  numeroZdc: string;
  numeroZc: string;
  source: HouseholdSource | '';
  statutLocal: HouseholdLocalStatus | '';
  tailleMenage: number | '';
  nomRepondant: string;
  prenomRepondant: string;
  surnomRepondant: string;
  telRepondant: string;
  numeroConcession: number | null;
  numeroMenage: number | null;
  localConcessionId: string;
  numeroEnregistrement: string;
  numeroCoupon: string;
  serverHouseholdId: string | null;
  [key: string]: unknown;
}

export const EMPTY_HOUSEHOLD_CONTEXT: HouseholdContextValue = {
  code: '',
  localHouseholdId: '',
  codeLocalite: '',
  idZdc: '',
  numeroZdc: '',
  numeroZc: '',
  source: '',
  statutLocal: '',
  tailleMenage: '',
  nomRepondant: '',
  prenomRepondant: '',
  surnomRepondant: '',
  telRepondant: '',
  numeroConcession: null,
  numeroMenage: null,
  localConcessionId: '',
  numeroEnregistrement: '',
  numeroCoupon: '',
  serverHouseholdId: null,
};

export function normalizeHouseholdContext(
  household?: Record<string, any> | null,
): HouseholdContextValue {
  if (!household) {
    return {...EMPTY_HOUSEHOLD_CONTEXT};
  }

  const code = String(
    household.code ?? household.localHouseholdId ?? '',
  );
  const source =
    household.source === HOUSEHOLD_SOURCES.LOCAL
      ? HOUSEHOLD_SOURCES.LOCAL
      : HOUSEHOLD_SOURCES.SERVEUR;

  return {
    ...household,
    code,
    localHouseholdId: String(household.localHouseholdId ?? code),
    codeLocalite: String(household.codeLocalite ?? ''),
    idZdc: String(household.idZdc ?? ''),
    numeroZdc: String(household.numeroZdc ?? ''),
    numeroZc: String(household.numeroZc ?? ''),
    source,
    statutLocal: household.statutLocal ?? '',
    tailleMenage: household.tailleMenage ?? '',
    nomRepondant: String(household.nomRepondant ?? ''),
    prenomRepondant: String(household.prenomRepondant ?? ''),
    surnomRepondant: String(household.surnomRepondant ?? ''),
    telRepondant: String(household.telRepondant ?? ''),
    numeroConcession: household.numeroConcession ?? null,
    numeroMenage: household.numeroMenage ?? null,
    localConcessionId: String(household.localConcessionId ?? ''),
    numeroEnregistrement: String(household.numeroEnregistrement ?? ''),
    numeroCoupon: String(
      household.numeroCoupon ?? household.coupon ?? '',
    ),
    serverHouseholdId: household.serverHouseholdId ?? null,
  };
}

export function generateLocalHouseholdId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomPart = CryptoJS.lib.WordArray.random(16)
    .toString(CryptoJS.enc.Hex)
    .toUpperCase();

  return `LOCAL-${timestamp}-${randomPart}`;
}

export async function replaceZoneAssignments(zones: any[]): Promise<any[]> {
  const key: any = await getRealmKey2();
  const realm = new Realm({
    path: 'rsucollecte.realm',
    encryptionKey: new Uint8Array(key),
  });
  try {
    const mappedZones = zones
      .filter(zone => zone?.idZdc !== null && zone?.idZdc !== undefined)
      .map(zone => ({
        idZdc: String(zone.idZdc),
        numeroZdc: zone.numeroZdc == null ? null : String(zone.numeroZdc),
        nomZdc: zone.nomZdc == null ? null : String(zone.nomZdc),
        numeroZc: zone.numeroZc == null ? null : String(zone.numeroZc),
        codeLocalite: String(zone.codeLocalite ?? ''),
        libelleLocalite: String(zone.libelleLocalite ?? ''),
        codeCommune: String(zone.codeCommune ?? ''),
        nomCommune: String(zone.nomCommune ?? ''),
        codeProvince: String(zone.codeProvince ?? ''),
        nomProvince: String(zone.nomProvince ?? ''),
        codeRegion: String(zone.codeRegion ?? ''),
        nomRegion: String(zone.nomRegion ?? ''),
        zd: true,
        milieuResidence: String(zone.milieuResidence ?? ''),
        qouta: Number.isInteger(zone.qouta) ? zone.qouta : 0,
      }));
    const uniqueZones = Array.from(
      new Map(mappedZones.map(zone => [zone.idZdc, zone])).values(),
    );

    realm.write(() => {
      // Les anciennes affectations sont remplaçables; les ménages LOCAL ne sont jamais touchés.
      realm.delete(realm.objects('localites'));
      uniqueZones.forEach(zone => realm.create('localites', zone));
    });

    return Array.from(realm.objects('localites')).map(zone =>
      JSON.parse(JSON.stringify(zone)),
    );
  } finally {
    realm.close();
  }
}

export async function replaceSystematicLocalities(localities: any[]): Promise<any[]> {
  const key: any = await getRealmKey2();
  const realm = new Realm({
    path: 'rsucollecte.realm',
    encryptionKey: new Uint8Array(key),
  });
  try {
    const normalized = normalizeSystematicLocalities(localities);
    realm.write(() => {
      realm.delete(realm.objects('localites'));
      normalized.forEach(locality => realm.create('localites', locality));
    });
    return Array.from(realm.objects('localites')).map(item =>
      JSON.parse(JSON.stringify(item)),
    );
  } finally {
    realm.close();
  }
}

const schemas:any = [
   {
        name: 'enqueteur',
        properties: {
          codeEnqueteur: 'string',
          nomEnqueteur: 'string',
          passwordEnqueteur:'string',
          updated:'string',
          prenomEnqueteur: 'string',
          codeControleur: 'string',
          nomControleur: 'string',
          prenomControleur: 'string',
          contactControleur: 'string',
          numeroEnqueteur: 'int?',
          typePassage: 'string?',
          dateServer: 'string?',
         
         
         
        },
      },
  {
    name: "localites",
    properties: {
      codeLocalite: "string",
      nomRegion: "string",
      nomProvince: "string",
      nomCommune: "string",
      codeRegion: "string",
      codeProvince: "string",
      codeCommune: "string",
      libelleLocalite: "string",
      nomLocalite: "string?",
      quota: "int?",
      idZdc: "string?",
      numeroZdc: "string?",
      nomZdc: "string?",
      numeroZc: "string?",
      zd: "bool",
      milieuResidence: "string",
      qouta: "int",
    },
  },
  {
    name: "menagePreIdentifies",
    properties: {
      code: "string",
      nomRepondant: "string",
      prenomRepondant: "string",
      surnomRepondant: "string",
      telRepondant: "string",
      numeroCoupon: "string",
      tailleMenage: "int",
      codeLocalite: "string",
      nomRepresentantConcession: "string",
      prenomRepresentantConcession: "string",
      numeroConcession: "int",
      numeroMenage: "int",
    },
  },
  {
    name: 'concessions',
    primaryKey: 'localConcessionId',
    properties: {
      localConcessionId: 'string', idZdc: 'string?', numeroZdc: 'string?',
      codeLocalite: 'string', numeroConcession: 'int',
      statutHabitation: 'string', situationGeographique: 'string?',
      longitude: 'string?', latitude: 'string?', precision: 'string?',
      dateCreation: 'string', dateDerniereModification: 'string',
    },
  },
  {
    name: 'menages',
    primaryKey: 'localHouseholdId',
    properties: {
      localHouseholdId: 'string',
      codeLocalite: 'string',
      idZdc: 'string?',
      numeroZdc: 'string?',
      numeroZc: 'string?',
      source: 'string',
      statutLocal: 'string',
      dateCreation: 'string',
      serverHouseholdId: 'string?',
      numeroConcession: 'int?',
      numeroMenage: 'int?',
      localConcessionId: 'string?',
      numeroEnregistrement: 'string?',
      nomRepondant: 'string',
      prenomRepondant: 'string',
      surnomRepondant: 'string',
      telRepondant: 'string',
      tailleMenagePreIdentifiee: 'int?',
      numeroCoupon: 'string?',
      dateDerniereModification: 'string',
      erreurSynchronisation: 'string?',
    },
  },
  {
    name: "section3_1",
    properties: {
      numeroMenage: "string",
      numeroOrdre: "string",
      nom: "string",
      prenom: "string",
      surnom: "string",
      telephone: "string",
      telephoneRessource: "string",
      sexe: "string",
      dateNaissance: "string",
      acteNaissance: "string",
      possedePermis: "string",
      age: "string",
      ageEnMois: "string",
      presence: "string",
      vieContinue: "string",
      intentionRester: "string",
      possedeWuri: "string",
      possederJustificatifWuri: "string"
    },
  },
   {
        name: 'section3_2',
        properties: {
          typeDocIdentite:"string",
          listeDocIdentite:"string",
          listeMaladieChronique:"string",
          referenceDocIdentite:"string",
          etatMatrimonial:"string",
          lienParenteAvecChefMenage:"string",
          repondant:"string",
          statut:"string",
          //numeroWuri:"string",
          //rid:"string",
          statutPereBiologique:"string",
          statutMereBiologique:"string",
          numeroOrdreResponsable:"string",
          numeroOrdreMere:"string",
          frequenteAnneeEnCours:"string",
          plusHauteClasseAchevee:"string",
          categorieSocioPro:"string",
          handicap:"string",
          lieuDoc:"string",
          dateDoc:"string",
          maladieChronique:"string",
          numeroMenage:"string",
          photo:'string',
          numeroOrdre:'string',
          terrain:"string",
          lire:"string",
          paysOrigineRefugie:"string",
          regionProvenance:"string?",
          provinceProvenance:"string?",
          communeProvenance:"string?",
          localiteProvenance:"string?",
          autreCategorieProfessionnelle:"string?",
          travail:"string",
          brancheActivite:"string",
          serviceOuProduitEmployeur:"string",
          justificationActCnib:"string"
          

         
         
         
        },
      },
      
        {
        name: 'section1',
        properties: {
          
          numeroMenage:"string",
          longitude:"string",
          latitude:"string",
          precision:"string",
          codeCommune:"string",
          codeProvince:"string",
          codeRegion:"string",
          nomCommune:"string",
          nomRegion:"string",
          nomProvince:"string",
          localite:"string",
          residence:"string",
          quartier:"string",
          zoneDenombrement:"string",
          taille:"string",
          typeMenage:"string?",
          statutMenage:"string?",
          numeroConcession:'string?',
          statutHabitationConcession:'string?',
          situationGeographiqueConcession:'string?',
          numeroMenageDocumentaire:'string?',
          regionProvenanceMenage:'string?',
          provinceProvenanceMenage:'string?',
          communeProvenanceMenage:'string?',
          localiteProvenanceMenage:'string?',
          paysOrigineMenage:'string?',
          numeroEnregistrement:'string?'
          

         
         
         
        },
      },
         {
        name: 'section2',
        properties: {
          
          numeroMenage:"string",
          codeEnqueteur:"string",
          nomEnqueteur:"string",
          codeControleur:"string",
          contactControleur:"string",
          nomControleur:"string",
          prenomControleur:"string",
          prenomEnqueteur:"string"
          

         
         
         
        },
      },
         {
        name: 'section4',
        properties: {
          numeroMenage:"string",
          zoneResidence:"string",
          typeLogementBatimenePrincipal:"string",
          principalSourceEauSaisonSeche:"string",
          principalSourceEauSaisonPluvieuse:"string",
          accessEauPotableSaisonSeche:"string",
          accessEauPotableSaisonPluvieuse:"string",
          ordure:"string",
          natureMurBatimentPrincipal:"string",
          natureToitureBatimentPrincipal:"string",
          natureSol:"string",
          principalModeEclairage:"string",
          typeAisance:"string",
          statutOcupationLogement:"string",
          sourceEnergieCuisine:"string",
          nbPieceLogement:"string"
         
          

         
         
         
        },
      },
       {
        name: 'section5_1',
        properties: {
          numeroMenage:"string",
          superficieTerrePossedee:"string",
          superficieExploite:"string",
          superficieVivriere:"string",
          superficieRente:"string",
          nbRepasJour:"string",
          aideRecu:"string",
          origineAide:"string"
          

         
         
         
        },
      },
       {
        name: 'section5_2',
        properties: {
          numeroMenage:"string",
          possedeAnimaux:"string",
          nbAnimaux:"string",
          camelins:"string",
          bovins:"string",
          caprins:"string",
          ovins:"string",
          asins:"string",
          porcins:"string",
          equins:"string",
          volailles:"string",
          autres:"string",
          mouton:'string',
          vache:'string'
          

         
         
         
        },
      },
       {
        name: 'section6_1',
        properties: {
          numeroMenage:"string",
          tracteur:"string",
          pulverisateur:"string",
          multiculteur:"string",
          charette:"string",
          charue:"string",
          houeAsineEtoile:"string",
          animauxTraie:"string",
          semoir:"string",
          groupeMotoPompe:"string",
          pompeManuelle:"string",
          petitEquipementAgricole:"string",
          panneauxSolaires:"string",
          brouette:"string",
          poussePousse:"string",
          camionnette:"string",
          tricyleUtilitaire:"string",
          refrigerateurCongelateur:"string",
          bienPro:"string",
          machineCoudre:"string",
          machineALaver:'string',
          personnesQuiTravail:'string'
           
        },
      },
       {
        name: 'section6_2',
        properties: {
          numeroMenage:"string",
          auto:"string",
          moto:"string",
          velo:"string",
          television:"string",
          posteRadio:"string",
          climatiseur:"string",
          telephoneMobil:"string",
          cuisiniere:"string",
          bienNonPro:"string",
          foyerAmeliore:"string",
          matelas:"string",
          decodeur:"string",
          plaqueSolaire:"string",
          ventilateurBrasseur:"string",
          microOnde:'string',
          enfantsZeroQuatorze:'string',
          possedeOrdi:'string'
           
        },
      },
       {
        name: 'section8',
        properties: {

          personneTravail:"string",
          mineur:"string",
          moinsDe5:"string?",
          cinqAQuatorze:"string?",
          quinzeADixSept:"string?",
          dixHuitEtPlus:"string?",
          taillePre:"string",
          tailleCollecte:"string",
          differenceTaille:"string",
          explicationTaille:"string",
          nomChefPre:"string",
          prenomChefPre:"string",
          telephoneChefPre:"string",
          nomChefCollecte:"string",
          prenomChefCollecte:"string",
          telephoneChefCollecte:"string",
          explicationChef:"string",
          observation:"string",
          numeroMenage:"string"
          
           
        },
      },
      {
        name: 'section7',
        properties: {
          numeroMenage:"string",
          satisfactionBesionEducation:"string",
          satisfactionBesionSante:"string",
          premierRecoursEnfants:"string",
          premierRecoursMembre:"string",
          assuranceMaladie:"string",
          mutuelleSante:"string",
          nomMutuelleSante:"string",
          raisonsEduction:"string",
          raisonsSante:"string"
           
        },
      },
        {
        name: 'date_debut',
        properties: {
          date:"string",
          heure:"string",
          qrcode:"string",
          numeroMenage:'string',
          nomPrenomRepondant:"string" ,
          lienRepondantAvecLeCm:"string"
         
        },
      },
       {
        name: 'date_fin',
        properties: {
          date:"string",
          heure:"string",
          duree:'string?',
          numeroMenage:'string'
         
        },
      },
        {
        name: 'nemero_ordre',
        properties: {
          numero:"string",
        
          numeroMenage:'string'
         
        },
      },
        {
        name: 'menage_enquete',
        properties: {
          code:"string"
         
        },
      },
        {
        name: 'menage_valide',
        properties: {
          code:"string"
         
        },
      },
  // ... Ajoute tous tes autres schémas ici (section3_2, section4, section5_1, section5_2, etc.)
];

export async function getRealmKey(): Promise<Buffer> {
  try {
    console.log(" Début récupération de la clé Realm...");

    // Vérifier si une clé est déjà stockée
    const storedKey = await SInfo.getItem('realm-key', SINFO_OPTIONS);
    console.log(" storedKey récupéré:", storedKey ? " trouvé" : "❌ non trouvé");

    const secrets = await getSecrets();
    console.log(" Secrets récupérés:", !!secrets);

    if (storedKey) {
      const bufferKey = Buffer.from(storedKey, 'base64');
      console.log(" Clé existante chargée, taille:", bufferKey.length, "bytes");
      return bufferKey;
    } else {
      console.log(" Aucune clé trouvée, génération à partir du masterKey...");

      // Générer clé maîtresse depuis secrets
      const masterKey: any = secrets.secretKey;
      console.log("masterKey longueur:", masterKey?.length || 0);

      // Dériver en SHA-512 (64 bytes)
      const derivedKeyWordArray = CryptoJS.SHA512(
        CryptoJS.lib.WordArray.create(masterKey)
      );
      console.log(" derivedKeyWordArray sigBytes:", derivedKeyWordArray.sigBytes);

      const derivedKey = Buffer.from(
        CryptoJS.enc.Hex.stringify(derivedKeyWordArray),
        'hex'
      );
      console.log(" Clé dérivée générée, taille:", derivedKey.length, "bytes");

      // Stocker la clé maîtresse en base64
      await SInfo.setItem(
        'realm-key',
        Buffer.from(masterKey).toString('base64'),
        SINFO_OPTIONS
      );
      console.log("💾 Clé maîtresse stockée avec succès");

      return derivedKey; // Buffer 64 bytes
    }
  } catch (error) {
    console.error(" Erreur dans getRealmKey2:", error);
    throw error;
  }
}

export async function getRealmKeyFromSinfo(){
      const secrets = await getSecrets();

      const encryptionKey = Buffer.from(secrets.realmKey!, "base64");
      console.log("Clé depuis Sinfo=========> ",encryptionKey)
      return encryptionKey

}

export function useRealm() {
  const [realm, setRealm] = useState<Realm | null>(null);

  useEffect(() => {
    let realmInstance: Realm;

    const openRealm = async () => {
      try {
        const key = await getRealmKey2(); // ta fonction avec SInfo
        realmInstance = await Realm.open({
          path: "rsucollecte.realm",
          schema: schemas,
          schemaVersion: REALM_SCHEMA_VERSION,
          encryptionKey: new Uint8Array(key),
           //deleteRealmIfMigrationNeeded: true,
        });
        console.log("✅ Realm ouvert avec tous les schémas.");
        setRealm(realmInstance);
      } catch (err) {
        console.error("❌ Erreur ouverture Realm:", err);
      }
    };

    openRealm();

    return () => {
      if (realmInstance && !realmInstance.isClosed) {
        realmInstance.close();
        console.log("🔒 Realm fermé proprement.");
      }
    };
  }, []);

  return realm;
}


export async function getRealmKey2(): Promise<Buffer> {
  try {
    // Vérifier si une clé existe déjà
    const storedKey = await SInfo.getItem('realm-key', SINFO_OPTIONS);

    if (storedKey) {
      const keyBuffer = Buffer.from(storedKey, 'base64');
      console.log("🔑 Clé existante retrouvée. Taille =", keyBuffer.length);
      if (keyBuffer.length !== 64) {
        throw new Error(`Clé invalide (${keyBuffer.length} bytes, attendu 64)`);
      }
      return keyBuffer;
    }

    // Pas de clé existante → en générer une
    //console.log("⚡ Génération d'une nouvelle clé...");

    // Générer 64 octets aléatoires EXACTEMENT
    const randomBytes = CryptoJS.lib.WordArray.random(64); // mais ATTENTION = 64 words (x4 bytes)
    const randomHex = CryptoJS.enc.Hex.stringify(randomBytes).slice(0, 128); // 128 caractères hex = 64 bytes
    const keyBuffer = Buffer.from(randomHex, 'hex');

    if (keyBuffer.length !== 64) {
      throw new Error(`Erreur génération : ${keyBuffer.length} bytes`);
    }

    // Sauvegarde en base64
    await SInfo.setItem('realm-key', keyBuffer.toString('base64'), SINFO_OPTIONS);

   // console.log("✅ Nouvelle clé générée et sauvegardée (64 bytes).");
    return keyBuffer;

  } catch (err) {
    console.error("❌ Erreur dans getRealmKey2:", err);
    throw err;
  }
}



 export const getKey =async ()=>{
    const key = await getRealmKey();
      console.log("La cle==> ",key)
    return key
  
  }

const SECRET_KEY:any = Config.SECRET_KEY;
export const encryptValue = (text:any) => {
  try {
    const ciphertext = CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
    return ciphertext;
  } catch (error) {
    console.error("Erreur chiffrement :", error);
    return null;
  }
};

export const decryptValue = (ciphertext:any) => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    return originalText;
  } catch (error) {
    console.error("Erreur déchiffrement :", error);
    return null;
  }
};



 export const updateLocalPassword=async (password:any)=>{
  const key = await getRealmKey2(); 
    const realm = new Realm({ path: "rsucollecte.realm", encryptionKey: new Uint8Array(key)});
 try {
    let enq:any = realm.objects("enqueteur")[0];

    if (enq) {
      realm.write(() => {
        enq.passwordEnqueteur = password;
        enq.updated = "true";
      });
      console.log(" Mot de passe mis à jour :", password);
    
    } else {
      console.log(" Aucun enqueteur trouvé dans la base.");
    }
  } catch (error) {
    console.error("Erreur updatePassword :", error);
  } finally {
    realm.close();
  }

 }
