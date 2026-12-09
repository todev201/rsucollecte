//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert,ScrollView, FlatList, TouchableOpacity, Button, PermissionsAndroid, Modal } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { fonts } from '../fonts';
import useAuth from '../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ActivityIndicator, TextInput } from 'react-native-paper';
import CryptoJS from "react-native-crypto-js";
import RNFS from 'react-native-fs';
import AXIOS_INSTANCE from '../../src/api/Instance';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from '@react-native-community/geolocation';
import { err } from 'react-native-svg/lib/typescript/xml';
import { useFocusEffect } from '@react-navigation/native';
import Realm from 'realm';

import { getSecrets } from '../utilities/secret';
import {
  getRealmKey2,
  HOUSEHOLD_LOCAL_STATUSES,
  HOUSEHOLD_SOURCES,
} from '../utilities/utilities';
import {
  buildSystematicCollectionPayloadFromRealm,
  createSystematicCollectionContractTemplate,
  SystematicPayloadBuildError,
  validateSystematicCollectionPayload,
} from '../utilities/systematicCollectionPayload';
import {SummaryCard, SummaryGroup, SummaryRow} from './ui/SummaryCard';

const SummaryAction = ({label, icon = 'edit', onPress, primary = false}: any) => (
  <TouchableOpacity
    accessibilityRole="button"
    accessibilityLabel={label}
    activeOpacity={0.8}
    onPress={onPress}
    style={[styles.summaryAction, primary && styles.summaryActionPrimary]}>
    <AntDesign
      name={icon}
      size={17}
      color={primary ? '#ffffff' : '#2457c5'}
    />
    <Text
      style={[
        styles.summaryActionText,
        primary && styles.summaryActionTextPrimary,
      ]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const SummaryFooter = ({onEdit, label, onAdd}: any) => (
  <View style={styles.summaryFooter}>
    {onAdd ? (
      <SummaryAction
        label="Ajouter un membre"
        icon="plus"
        onPress={onAdd}
        primary
      />
    ) : null}
    <SummaryAction label={label || 'Modifier la section'} onPress={onEdit} />
  </View>
);


// create a component


const Resume = ({navigation}) => {
const auth=useAuth()
const [chargement, setChargement] = useState(false);
const [btn, setBtn] = useState(false);
const [formState, setFormState] = useState<any>({});
const [systematicPayloadPreview, setSystematicPayloadPreview] = useState('');
const [systematicPayloadPreviewErrors, setSystematicPayloadPreviewErrors] = useState<string[]>([]);
const[zoneResidence,setZoneResidence]=useState('')
const[typeLogementBatimenePrincipal,setTypeLogementBatimentPrincipal]=useState('')
const[principalSourceEauSaisonPluvieuse,setPrincipalSourceEauSaisonPluvieuse]=useState('')
const[principalSourceEauSaisonSeche,setPrincipalSourceEauSaisonSeche]=useState('')
const[accessEauPotableSaisonPluvieuse,setAccess2]=useState('')
const[accessEauPotableSaisonSeche,setAccess1]=useState('')
const[ordure,setOrdure]=useState('')
const[natureMurBatimentPrincipal,setNatureMurBatimentPrincipal]=useState('')
const[natureToitureBatimentPrincipal,setNatureToitureBatimentPrincipal]=useState('')
const[natureSol,setNatureSol]=useState('')
const[principalModeEclairage, setPrincipalModeEclairage]=useState('')
const[explication, setExplication]=useState('')
const[observation, setObservation]=useState('')
const[bienPro, setBienPro]=useState('')
const[bienNonPro, setBienNonPro]=useState('')
const[prenomEnq, setPrenomEnq]=useState('')
const[explicationChef, setExplicationChef]=useState('')

const[repondant, setRepondant]=useState('')
const[lien, setLien]=useState('')

const[typeAisance,setTypeAisance]=useState('')
const[statutOcupationLogement,setStatutOcupationLogement]=useState('')
const[sourceEnergieCuisine,setSourceEnergieCuisine]=useState('')
const[nbPieceLogement,setNbPieceLogement]=useState('')

const[precision,setPrecision]=useState('')

const[taillePre,setTaillePre]=useState('')


const[taille,setTaille]=useState('')
const[loading,setLoading]=useState(false)
const[loading2,setLoading2]=useState(false)
const[edit,setEdit]=useState(true)

 const[dateCommencement,setDateCommencement]=useState('')
 const[heureCommencement,setHeurCommencement]=useState('')

 const[dateTerminaison,setDateTerminaison]=useState('')
 const[heureFin,setHeureFin]=useState('')

 const[longitude,setLongitude]=useState('')
 const[latitude,setLatitude]=useState('')
 const[quartier,setQuartier]=useState('')
 const[membres,setMembres]=useState([])

 const[membre,setMembre]=useState([])
 const[aideRecu,setAideRecu]=useState('')
 const[nbRepasJour,setNbRepasJour]=useState('')
 const[origineAide,setOrigineAide]=useState('')
 const[superficieTerrePossedee,setSuperficieTerrePossedee]=useState('')
 const[superficieExploite,setSuperficieExploite]=useState('')
 const[superficieRente,setSuperficieRente]=useState('')
 const[superficieVivriere,setSuperficieVivriere]=useState('')

 const [possedeAnimaux, setPossedeAnimaux] = useState('0');
 const [nbAnimaux, setNbAnimaux] = useState('0');
 const[mouton,setMouton]=useState('0')
 const[vache,setVache]=useState('0')
 const [camelins, setCamelins] = useState('0');
 const [bovins, setBovins] = useState('0');
 const [caprins, setCaprins] = useState('0');
 const [ovins, setOvins] = useState('0');
 const [equins, setEquins] = useState('0');
 const [porcins, setPorcins] = useState('0');
 const [asins, setAsins] = useState('0');
 const [volailles, setVolailles] = useState('0');
 const [autres, setAutres] = useState('0');

 const[tracteur,setTracteur]=useState('0')
 const[personneTravail,setPersonneTravail]=useState('0')
 const[machineLaver,setMachineLaver]=useState('0')
 const[microOnde,setMicroOnde]=useState('0')
 const[mineur,setMineur]=useState('0')
 const[ventilateur,setVentilateur]=useState('0')

 const[ordi,setOrdi]=useState('0')
 const[pulverisateur,setPulverisateur]=useState('0')
 const[multiculteur,setMulticulteur]=useState('0')
 const[charette,setCharette]=useState('0')
 const[charue,setCharue]=useState('0')
 const[houeAsineEtoile,setHoueAsineEtoile]=useState('0')
 const[animauxTraie,setAnimauxTraie]=useState('0')
 const[semoir,setSemoir]=useState('0')
 const[groupeMotoPompe,setGroupeMotoPompe]=useState('0')
 const[pompeManuelle,setPompeManuelle]=useState('0')
 const[petitEquipementAgricole,setPetitEquimentAgricole]=useState('0')
 const[panneauxSolaires,setPanneauxSolaires]=useState('0')
 const[brouette,setBrouette]=useState('0')
 const[poussePousse,setPoussePousse]=useState('0')
 const[camionnette,setCamionnette]=useState('0')
 const[tricyleUtilitaire,setTricycleUtilitaire]=useState('0')
 const[refrigerateurCongelateur,setRefrigerateurCongelateur]=useState('0')
 const[machineCoudre,setMachineCoudre]=useState('0')

 const[auto,setAuto]=useState('0')
  const[getIng,setGetIng]=useState(false)

    const[moto,setMoto]=useState('0')
    const[velo,setVelo]=useState('0')
    const[password,setPassword]=useState('0')
    const[username,setUsername]=useState('0')

    const[television,setTelevision]=useState('0')
    const[posteRadio,setPosteRadio]=useState('0')
    const[climatiseur,setClimatiseur]=useState('0')
    const[telephoneMobil,setTelephoneMobil]=useState('0')
    const[cuisiniere,setCuisiniere]=useState('0')
    const[foyerAmeliore,setFoyerAmeliore]=useState('0')
    const[matelas,setMatelas]=useState('0')
    const[profil,setProfil]=useState('')

    const[decodeur,setDecodeur]=useState('0')
    const[plaqueSolaire,setPlaqueSolaire]=useState('0')
    const [dataMenage ,setDataMenage]=useState({})
    const [satisfactionBesionEducation, setSatisfactionBesionEducation] = useState('');
    const [satisfactionBesionSante, setSatisfactionBesionSante] = useState('');
  
    const [premierRecoursEnfants, setPremierRecoursEnfant] = useState('');
    const [premierRecoursMembre, setPremierRecoursMembre] = useState('');

    const [mutuelleSante, setMutuelleSante] = useState('');
    const [assuranceMaladie, setAssuranceMaladie] = useState('');
    const [raisonsEduction, setRaisonEducation] = useState('');
    const [pas, setPas] = useState(0);

   
    const [raisonsSante, setRaisonSante] = useState('');
    const [agence, setAgence] = useState('ISSP');
   
  

    const getAgence=async ()=>{
      let ag:any=  await AsyncStorage.getItem('agence')
      setAgence(ag)
    }
const getCredentials=async ()=>{
  let profil:any= await AsyncStorage.getItem("profil")
    const key = await getRealmKey2(); 
      const realm = new Realm({ path: "rsucollecte.realm", encryptionKey: new Uint8Array(key)});
    let enq:any = realm.objects("enqueteur")[0];


   //let username:any= await AsyncStorage.getItem("username")
   //let password:any= await AsyncStorage.getItem("password")
   const prenomEnqueteur:any =await AsyncStorage.getItem("prenomEnqueteur")
   setPrenomEnq(prenomEnqueteur)
   setUsername(enq.codeEnqueteur)
   setPassword(enq.passwordEnqueteur)
   console.log("Password enq======> ",enq.passwordEnqueteur)
   setProfil(profil)
   realm.close()
}


const saveLocaliteEdition = async (value:any) => {
   let datas:any=[]
   //console.log("les datas",datas)
    try {
        const data = await AsyncStorage.getItem('localitesEdition');
        if (data !== null) {
         datas= JSON.parse(data);
         console.log("les datas",datas)
         if(!datas.includes(value)){
            datas.push(value)
            await AsyncStorage.setItem('localitesEdition', JSON.stringify(datas));
         }
         else{
            console.log("existe")
         }
        }else{
            datas.push(value)
            await AsyncStorage.setItem('localitesEdition', JSON.stringify(datas));
        }
      } catch (error) {
        console.log('Erreur lors du chargement des données :', error);
      }
  };

  const saveLocaliteValide = async (value:any) => {
    let datas:any=[]
 
     try {
         const data = await AsyncStorage.getItem('localitesValide');
         if (data !== null) {
          datas= JSON.parse(data);
          if(!datas.includes(value)){
             datas.push(value)
             await AsyncStorage.setItem('localitesValide', JSON.stringify(datas));
          }
          else{
            console.log("existe")
         }
         }
         else{
            datas.push(value)
            await AsyncStorage.setItem('localitesValide', JSON.stringify(datas));
        }
       } catch (error) {
         console.log('Erreur lors du chargement des données :', error);
       }
   };

  const loadMembers=async (realm:any)=>{
    //console.log('reload')

    let m=[]
    // const key = await getRealmKey2();
   // let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
    section3_1= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
    for (let index = 0; index < section3_1.length; index++) {
      section3_1Copy.push(JSON.parse(JSON.stringify(section3_1[index])))   
  }
  for (let index = 0; index < section3_2.length; index++) {
      section3_2Copy.push(JSON.parse(JSON.stringify(section3_2[index])))
      
  }
 for (let i = 0; i < section3_1Copy.length; i++) {
  for (let j = 0; j < section3_2Copy.length; j++) {
 
      if((section3_1Copy[i]['numeroMenage']==section3_2Copy[j]['numeroMenage']) &&(section3_1Copy[i]['numeroOrdre']==section3_2Copy[j]['numeroOrdre'])){
          //membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})
         m.push({key:section3_1Copy[i].age})
        }  
  }
  
 }
    
    let x=m.filter(function(el:any){
      return Number(el.key)>=0 &&  Number(el.key)<=5
    })
    //console.log("Le x  : ",x)
    setPas(x.length)
 
    
   
    //console.log("Les membres deja dans la base : ",membres)
    realm.close()
  }
   
    const refreshGps=async ()=>{
         const key = await getRealmKey2();
      
        setLoading2(true)
       // setEdit(false)
        Geolocation.getCurrentPosition(
          //Will give you the current location
          (position) => {
            
            //getting the Longitude from the location json
            const currentLongitude =
              JSON.stringify(position.coords.longitude);
        
            //getting the Latitude from the location json
            const currentLatitude =
              JSON.stringify(position.coords.latitude);
      
              const currentPrecision =  JSON.stringify((position.coords.accuracy))
             // JSON.stringify((position.coords.accuracy)).substring(0,JSON.stringify((position.coords.accuracy)).indexOf('.'));
                setLatitude(currentLatitude)
                setLongitude(currentLongitude)
                setPrecision(currentPrecision)
               
                let realm40 = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
                let exist=realm40.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
                realm40.write(() => {
         
                    exist[0].longitude=currentLongitude,
                    exist[0].latitude=currentLatitude,
                    exist[0].precision=currentPrecision
                    
                    
                   
                  }
              
                    
               
               )
               realm40.close()
                setLoading2(false)
                setEdit(true)
              
           }, (error) =>{
            setLoading2(false)
           
             console.log(error.message)
            }, { 
             enableHighAccuracy: true, timeout: 15000, maximumAge: 1000 
    
           }
        );
   
      }


 let dateDebut:any=[]
 let section1:any=[]
 let obS:any=[]
 let section2:any=[]
 let section3_1:any=[]
 let section3_2:any=[]
 let section4:any=[]
 let section5_1:any=[]
 let section5_2:any=[]
 let section6_1:any=[]
 let section6_2:any=[]
 let section7:any=[]
 let section8:any=[]
 let dateFin:any=[]
 let jsonFinal:any={}

 let dateDebutCopy:any=[]
 let section1Copy:any=[]
 let section2Copy:any=[]
 let section3_1Copy:any=[]
 let section3_2Copy:any=[]
 let section4Copy:any=[]
 let section5_1Copy:any=[]
 let section5_2Copy:any=[]
 let section6_1Copy:any=[]
 let section6_2Copy:any=[]
 let section7Copy:any=[]
 let section8Copy:any=[]
 let dateFinCopy:any=[]

 /*const tableHead = ['Head1', 'Head2', 'Head3', 'Head4'];
    const tableData = [
      ['1', '2', '3', '4'],
      ['a', 'b', 'c', 'd'],
    ];*/
const getTaille=async ()=>{
   // let t:any=await AsyncStorage.getItem('TAILLE')
    let t:any=  auth?.menageCourant['tailleMenage'].toString()

    console.log("<=============================Taile preidentifiée========================> ",t)
    setTaillePre(t)
}

const requestWritePermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the write');
        return true;
      } else {
        console.log('write denied');
        return false;
      }
    } catch (err) {
      Alert.alert(err.message);
      return false;
    }
  };

  const getDates =()=>{

  }

const action1 = async () => {
  const key = await getRealmKey2();
  let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});

  try {
    const numeroMenage = auth?.menageCourant.code;
    const filter = `numeroMenage=='${numeroMenage}'`;

    // 1. Requête unique pour toutes les données avec Array.from() pour éviter les boucles
    const [
      dateDebut,
      section1,
      section2, 
      section3_1,
      section3_2,
      section4,
      section5_1,
      section5_2,
      section6_1,
      section6_2,
      section7,
      section8,
      dateFin
    ] = await Promise.all([
      Array.from(realm.objects("date_debut").filtered(filter)),
      Array.from(realm.objects("section1").filtered(filter)),
      Array.from(realm.objects("section2").filtered(filter)),
      Array.from(realm.objects("section3_1").filtered(filter)),
      Array.from(realm.objects("section3_2").filtered(filter)),
      Array.from(realm.objects("section4").filtered(filter)),
      Array.from(realm.objects("section5_1").filtered(filter)),
      Array.from(realm.objects("section5_2").filtered(filter)),
      Array.from(realm.objects("section6_1").filtered(filter)),
      Array.from(realm.objects("section6_2").filtered(filter)),
      Array.from(realm.objects("section7").filtered(filter)),
      Array.from(realm.objects("section8").filtered(filter)),
      Array.from(realm.objects("date_fin").filtered(filter))
    ]);

    // 2. Fonction utilitaire pour cloner et nettoyer les objets
    const cloneAndCleanArray = (array: any[]) => {
      return array.map(item => {
        const cloned = JSON.parse(JSON.stringify(item));
        delete cloned.numeroMenage;
        return cloned;
      });
    };

    // 3. Traitement en parallèle des copies
    const [
      dateDebutCopy,
      section2Copy,
      section4Copy,
      section5_1Copy,
      section5_2Copy,
      section6_1Copy,
      section6_2Copy,
      section7Copy,
      section8Copy,
      dateFinCopy
    ] = [
      cloneAndCleanArray(dateDebut),
      cloneAndCleanArray(section2),
      cloneAndCleanArray(section4),
      cloneAndCleanArray(section5_1),
      cloneAndCleanArray(section5_2),
      cloneAndCleanArray(section6_1),
      cloneAndCleanArray(section6_2),
      cloneAndCleanArray(section7),
      cloneAndCleanArray(section8),
      cloneAndCleanArray(dateFin)
    ];

    // 4. Optimisation des membres avec Map pour O(1) lookup
    const section3_2Map = new Map();
    section3_2.forEach((item, index) => {
      const key = `${item.numeroMenage}_${item.numeroOrdre}`;
      section3_2Map.set(key, {item, index});
    });

    const membres = section3_1.map((s1Item, i) => {
      const lookupKey = `${s1Item.numeroMenage}_${s1Item.numeroOrdre}`;
      const s2Data = section3_2Map.get(lookupKey);
      
      if (s2Data) {
        return {
          key: i,
          partie1: {...s1Item, numeroMenage: undefined}, // Nettoyer directement
          partie2: {...s2Data.item, numeroMenage: undefined}
        };
      }
      return null;
    }).filter(Boolean);

    // 5. Mise à jour Realm en une seule transaction
    realm.write(() => {
      if (section1.length > 0) {
        section1[0].taille = membres.length.toString();
      }
    });

    // 6. Clone de section1 après mise à jour
    const section1Copy = cloneAndCleanArray(section1);

    // 7. Construction du JSON final
    const jsonFinal = {
      version: 3.0,
      codeMenage: numeroMenage,
      debut: dateDebutCopy[0],
      renseignementsDeControle: section2Copy,
      identificationDuMenage: {
        ...(section1Copy[0] || {}),
        taille: membres.length.toString(),
      },
      membres: membres,
      logementEauAssainissement: section4Copy[0],
      moyensExistences: {
        partie1: section5_1Copy[0],
        partie2: section5_2Copy[0]
      },
      possessionDeBiens: {
        biensProductifs: section6_1Copy[0],
        biensNonProductifs: section6_2Copy[0]
      },
      serviceSociauDeBase: section7Copy[0],
      generaliteSurLeMenage: section8Copy[0],
      dateFin: dateFinCopy[0]
    };

    // 8. Batch des setters avec destructuring
    const updateAllStates = (data: any) => {
      // États principaux
      setDataMenage(data);
      setMembres(data.membres);
      
      // États de dates
      setDateCommencement(data.debut?.date?.toString() || '');
      setHeurCommencement(data.debut?.heure?.toString() || '');
      setDateTerminaison(data.dateFin?.date?.toString() || '');
      setHeureFin(data.dateFin?.heure?.toString() || '');
      
      // Informations du répondant
      setRepondant(data.debut?.nomPrenomRepondant || '');
      setLien(data.debut?.lienRepondantAvecLeCm || '');
      
      // Géolocalisation
      const identification = data.identificationDuMenage || {};
      setLongitude(identification.longitude || '');
      setLatitude(identification.latitude || '');
      setPrecision(identification.precision || '');
      setQuartier(identification.quartier || '');
      setTaille(identification.taille || '');
      
      if (identification.latitude === '') {
        setEdit(false);
      }

      // Logement - fonction utilitaire pour split
      const splitValue = (value: string, index: number = 1) => {
        return value?.split('#')[index] || '';
      };

      const logement = data.logementEauAssainissement || {};
      setNatureMurBatimentPrincipal(splitValue(logement.natureMurBatimentPrincipal));
      setNatureToitureBatimentPrincipal(splitValue(logement.natureToitureBatimentPrincipal));
      setNatureSol(splitValue(logement.natureSol));
      setNbPieceLogement(logement.nbPieceLogement || '');
      setPrincipalModeEclairage(splitValue(logement.principalModeEclairage));
      setSourceEnergieCuisine(splitValue(logement.sourceEnergieCuisine));
      setStatutOcupationLogement(splitValue(logement.statutOcupationLogement));
      setTypeAisance(splitValue(logement.typeAisance));
      setTypeLogementBatimentPrincipal(splitValue(logement.typeLogementBatimenePrincipal));
      setZoneResidence(splitValue(logement.zoneResidence));
      setPrincipalSourceEauSaisonPluvieuse(splitValue(logement.principalSourceEauSaisonPluvieuse));
      setPrincipalSourceEauSaisonSeche(splitValue(logement.principalSourceEauSaisonSeche));
      setAccess2(splitValue(logement.accessEauPotableSaisonPluvieuse));
      setAccess1(splitValue(logement.accessEauPotableSaisonSeche));
      setOrdure(splitValue(logement.ordure));

      // Généralités
      const generalites = data.generaliteSurLeMenage || {};
      setObservation(generalites.observation || '');
      setExplication(generalites.explicationTaille || '');
      setExplicationChef(generalites.explicationChef || '');

      // Moyens d'existence
      const moyens = data.moyensExistences || {};
      const partie1 = moyens.partie1 || {};
      const partie2 = moyens.partie2 || {};
      
      setAideRecu(splitValue(partie1.aideRecu));
      setNbRepasJour(partie1.nbRepasJour || '');
      setOrigineAide(splitValue(partie1.origineAide));
      setSuperficieExploite(partie1.superficieExploite || '');
      setSuperficieTerrePossedee(partie1.superficieTerrePossedee || '');
      setSuperficieRente(partie1.superficieRente || '');
      setSuperficieVivriere(partie1.superficieVivriere || '');

      // Animaux
      setCamelins(partie2.camelins || '');
      setAutres(partie2.autres || '');
      setBovins(partie2.bovins || '');
      setCaprins(partie2.caprins || '');
      setEquins(partie2.equins || '');
      setAsins(partie2.asins || '');
      setNbAnimaux(partie2.nbAnimaux || '');
      setOvins(partie2.ovins || '');
      setPorcins(partie2.porcins || '');
      setPossedeAnimaux(splitValue(partie2.possedeAnimaux));
      setVolailles(partie2.volailles || '');
      setMouton(partie2.mouton || '');
      setVache(partie2.vache || '');

      // Biens productifs et non productifs
      const biens = data.possessionDeBiens || {};
      const biensProductifs = biens.biensProductifs || {};
      const biensNonProductifs = biens.biensNonProductifs || {};

      // Biens productifs
      setBienPro(biensProductifs.bienPro || '');
      setTracteur(biensProductifs.tracteur || '');
      setAnimauxTraie(biensProductifs.animauxTraie || '');
      setBrouette(biensProductifs.brouette || '');
      setCamionnette(biensProductifs.camionnette || '');
      setCharette(biensProductifs.charette || '');
      setCharue(biensProductifs.charue || '');
      setGroupeMotoPompe(biensProductifs.groupeMotoPompe || '');
      setHoueAsineEtoile(biensProductifs.houeAsineEtoile || '');
      setMachineCoudre(biensProductifs.machineCoudre || '');
      setMulticulteur(biensProductifs.multiculteur || '');
      setPanneauxSolaires(biensProductifs.panneauxSolaires || '');
      setPetitEquimentAgricole(biensProductifs.petitEquipementAgricole || '');
      setPompeManuelle(biensProductifs.pompeManuelle || '');
      setPoussePousse(biensProductifs.poussePousse || '');
      setPulverisateur(biensProductifs.pulverisateur || '');
      setRefrigerateurCongelateur(biensProductifs.refrigerateurCongelateur || '');
      setSemoir(biensProductifs.semoir || '');
      setTricycleUtilitaire(biensProductifs.tricyleUtilitaire || '');
      setMachineLaver(biensProductifs.machineALaver || '');
      setPersonneTravail(biensProductifs.personnesQuiTravail || '');

      // Biens non productifs
      setOrdi(splitValue(biensNonProductifs.possedeOrdi));
      setMicroOnde(biensNonProductifs.microOnde || '');
      setMineur(biensNonProductifs.enfantsZeroQuatorze || '');
      setVentilateur(biensNonProductifs.ventilateurBrasseur || '');
      setAuto(biensNonProductifs.auto || '');
      setBienNonPro(biensNonProductifs.bienNonPro || '');
      setClimatiseur(biensNonProductifs.climatiseur || '');
      setCuisiniere(biensNonProductifs.cuisiniere || '');
      setDecodeur(biensNonProductifs.decodeur || '');
      setFoyerAmeliore(biensNonProductifs.foyerAmeliore || '');
      setMatelas(biensNonProductifs.matelas || '');
      setMoto(biensNonProductifs.moto || '');
      setPlaqueSolaire(biensNonProductifs.plaqueSolaire || '');
      setPosteRadio(biensNonProductifs.posteRadio || '');
      setTelephoneMobil(biensNonProductifs.telephoneMobil || '');
      setTelevision(biensNonProductifs.television || '');
      setVelo(biensNonProductifs.velo || '');

      // Services sociaux
      const services = data.serviceSociauDeBase || {};
      setAssuranceMaladie(splitValue(services.assuranceMaladie));
      setMutuelleSante(splitValue(services.mutuelleSante));
      setPremierRecoursEnfant(splitValue(services.premierRecoursEnfants));
      setPremierRecoursMembre(splitValue(services.premierRecoursMembre));
      setSatisfactionBesionEducation(splitValue(services.satisfactionBesionEducation));
      setSatisfactionBesionSante(splitValue(services.satisfactionBesionSante));
      
      // Nettoyage des raisons
      const cleanReasons = (value: string) => {
        return value?.replace(/#/g, '').replace(/[1-4]/g, '') || '';
      };
      setRaisonSante(cleanReasons(services.raisonsSante));
      setRaisonEducation(cleanReasons(services.raisonsEduction));
    };

    // 9. Mise à jour de tous les états en une fois
    updateAllStates(jsonFinal);

    console.log("<================= JSON final optimisé ======================>");
    console.log("<================= Fin ======================>");

  } finally {
    // 10. Toujours fermer Realm
    realm.close();
  }
};

  const action =async ()=>{
   
     const key = await getRealmKey2();
    let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})

    dateDebut= realm.objects("date_debut").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    
    section2= realm.objects("section2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    //obS= realm.objects("observation").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

    section3_1= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section4= realm.objects("section4").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section5_1= realm.objects("section5_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section5_2= realm.objects("section5_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section6_1= realm.objects("section6_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section6_2= realm.objects("section6_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section7= realm.objects("section7").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    dateFin= realm.objects("date_fin").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section8= realm.objects("section8").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

    for (let index = 0; index < dateDebut.length; index++) {
        dateDebutCopy.push(JSON.parse(JSON.stringify(dateDebut[index])))
        
    }

    for (let index = 0; index < section2.length; index++) {
        section2Copy.push(JSON.parse(JSON.stringify(section2[index])))
        
    }
    for (let index = 0; index < section3_1.length; index++) {
        section3_1Copy.push(JSON.parse(JSON.stringify(section3_1[index])))
        
    }
    for (let index = 0; index < section3_2.length; index++) {
        section3_2Copy.push(JSON.parse(JSON.stringify(section3_2[index])))
        
    }
    for (let index = 0; index < section4.length; index++) {
        section4Copy.push(JSON.parse(JSON.stringify(section4[index])))
        
    }
    for (let index = 0; index < section5_1.length; index++) {
        section5_1Copy.push(JSON.parse(JSON.stringify(section5_1[index])))
        
    }
    for (let index = 0; index < section5_2.length; index++) {
        section5_2Copy.push(JSON.parse(JSON.stringify(section5_2[index])))
        
    }
    for (let index = 0; index < section6_1.length; index++) {
        section6_1Copy.push(JSON.parse(JSON.stringify(section6_1[index])))
        
    }
    for (let index = 0; index < section6_2.length; index++) {
        section6_2Copy.push(JSON.parse(JSON.stringify(section6_2[index])))
        
    }
    for (let index = 0; index < section7.length; index++) {
        section7Copy.push(JSON.parse(JSON.stringify(section7[index])))
        
    }
    for (let index = 0; index < section8.length; index++) {
      section8Copy.push(JSON.parse(JSON.stringify(section8[index])))
      
  }
    for (let index = 0; index < dateFin.length; index++) {
        dateFinCopy.push(JSON.parse(JSON.stringify(dateFin[index])))
        
    }



    for (let index = 0; index < dateDebutCopy.length; index++) {
        delete dateDebutCopy[index]['numeroMenage'];
        
    }
    for (let index = 0; index < section1Copy.length; index++) {
        delete section1Copy[index]['numeroMenage'];
        
    } for (let index = 0; index < section2Copy.length; index++) {
        delete section2Copy[index]['numeroMenage'];
        
    }
    /* for (let index = 0; index < section3_1Copy.length; index++) {
        delete section3_1Copy[index]['numeroMenage'];
        
    } for (let index = 0; index < section3_2Copy.length; index++) {
        delete section3_2Copy[index]['numeroMenage'];
        
    }*/
     for (let index = 0; index < section4Copy.length; index++) {
        delete section4Copy[index]['numeroMenage'];
        
    } for (let index = 0; index < section5_1Copy.length; index++) {
        delete section5_1Copy[index]['numeroMenage'];
        
    } for (let index = 0; index < section5_2Copy.length; index++) {
        delete section5_2Copy[index]['numeroMenage'];
        
    } for (let index = 0; index < section6_1Copy.length; index++) {
        delete section6_1Copy[index]['numeroMenage'];
        
    } for (let index = 0; index < section6_2Copy.length; index++) {
        delete section6_2Copy[index]['numeroMenage'];
        
    } 
    for (let index = 0; index < section7Copy.length; index++) {
        delete section7Copy[index]['numeroMenage'];
        
    } 

    for (let index = 0; index < section8Copy.length; index++) {
      delete section8Copy[index]['numeroMenage'];
      
  } 
    for (let index = 0; index < dateFinCopy.length; index++) {
        delete dateFinCopy[index]['numeroMenage'];
        
    }
let membres=[]

for (let i = 0; i < section3_1Copy.length; i++) {
for (let j = 0; j < section3_2Copy.length; j++) {

    if((section3_1Copy[i]['numeroMenage']==section3_2Copy[j]['numeroMenage']) &&(section3_1Copy[i]['numeroOrdre']==section3_2Copy[j]['numeroOrdre'])){
        membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})
    }
   
    
}

}

let membreTaille=[]
let s1Copy=[]
let s2Copy=[]
let exist2:any=realm.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)


realm.write(() => {
exist2[0].taille=membres.length.toString()
 }
)


section1= realm.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
for (let index = 0; index < section1.length; index++) {
section1Copy.push(JSON.parse(JSON.stringify(section1[index])))

}


   jsonFinal={
    version:3.0,
       codeMenage:auth?.menageCourant.code,
       debut:dateDebutCopy[0],
      
      
       renseignementsDeControle:section2Copy,
       identificationDuMenage:section1Copy[0],
       membres:membres,
       logementEauAssainissement:section4Copy[0],
       moyensExistences:{partie1:section5_1Copy[0],partie2:section5_2Copy[0]},
       possessionDeBiens:{biensProductifs:section6_1Copy[0],biensNonProductifs:section6_2Copy[0]},
       serviceSociauDeBase:section7Copy[0],
       generaliteSurLeMenage:section8Copy[0],
     
       dateFin:dateFinCopy[0]
       
   } 

  

 
   setDataMenage(jsonFinal)

console.log("<================= Debut json final ======================>")
/*if (jsonFinal.logementEauAssainissement[0].natureMurBatimentPrincipal=='1') {
    jsonFinal.logementEauAssainissement[0].natureMurBatimentPrincipal=
}*/

console.log(jsonFinal.identificationDuMenage)
console.log("<================= Fin json final ======================>")



realm.close()
console.log("<================= Debut setdata ======================>")

setMembres(jsonFinal.membres)
setDateCommencement(jsonFinal.debut["date"].toString())
setRepondant(jsonFinal.debut["nomPrenomRepondant"])
setLien(jsonFinal.debut["lienRepondantAvecLeCm"])
setHeurCommencement(jsonFinal.debut["heure"].toString())
setDateTerminaison(jsonFinal.dateFin["date"].toString())
setHeureFin(jsonFinal.dateFin["heure"].toString())
setLongitude(jsonFinal.identificationDuMenage.longitude)
setLatitude(jsonFinal.identificationDuMenage.latitude)
setPrecision(jsonFinal.identificationDuMenage.precision)
setQuartier(jsonFinal.identificationDuMenage.quartier)
setTaille(jsonFinal.identificationDuMenage.taille)

setNatureMurBatimentPrincipal(jsonFinal.logementEauAssainissement.natureMurBatimentPrincipal.split('#')[1])
setNatureToitureBatimentPrincipal(jsonFinal.logementEauAssainissement.natureToitureBatimentPrincipal.split('#')[1])
setNatureSol(jsonFinal.logementEauAssainissement.natureSol.split('#')[1])
setNbPieceLogement(jsonFinal.logementEauAssainissement.nbPieceLogement)
setPrincipalModeEclairage(jsonFinal.logementEauAssainissement.principalModeEclairage.split('#')[1])
//setPrincipalSourceEau(jsonFinal.logementEauAssainissement[0].principalSourceEau.split('#')[1])
setSourceEnergieCuisine(jsonFinal.logementEauAssainissement.sourceEnergieCuisine.split('#')[1])
setStatutOcupationLogement(jsonFinal.logementEauAssainissement.statutOcupationLogement.split('#')[1])
setTypeAisance(jsonFinal.logementEauAssainissement.typeAisance.split('#')[1])
setTypeLogementBatimentPrincipal(jsonFinal.logementEauAssainissement.typeLogementBatimenePrincipal.split('#')[1])
setZoneResidence(jsonFinal.logementEauAssainissement.zoneResidence.split('#')[1])
setPrincipalSourceEauSaisonPluvieuse(jsonFinal.logementEauAssainissement.principalSourceEauSaisonPluvieuse.split('#')[1])
setPrincipalSourceEauSaisonSeche(jsonFinal.logementEauAssainissement.principalSourceEauSaisonSeche.split('#')[1])
setAccess2(jsonFinal.logementEauAssainissement.accessEauPotableSaisonPluvieuse.split('#')[1])
setAccess1(jsonFinal.logementEauAssainissement.accessEauPotableSaisonSeche.split('#')[1])
setOrdure(jsonFinal.logementEauAssainissement.ordure.split('#')[1])

setObservation(jsonFinal.generaliteSurLeMenage.observation)
setExplication(jsonFinal.generaliteSurLeMenage.explicationTaille)
setExplicationChef(jsonFinal.generaliteSurLeMenage.explicationChef)

/*
const[principalSourceEauSaisonPluvieuse,setPrincipalSourceEauSaisonPluvieuse]=useState('')
const[principalSourceEauSaisonSeche,setPrincipalSourceEauSaisonSeche]=useState('')
const[accessEauPotableSaisonPluvieuse,setAccess2]=useState('')
const[accessEauPotableSaisonSeche,setAccess1]=useState('')
const[ordure,setOrdure]=useState('')
*/

if(jsonFinal.identificationDuMenage?.latitude==''){
setEdit(false)
}

setAideRecu(jsonFinal.moyensExistences.partie1.aideRecu.split('#')[1])  
setNbRepasJour(jsonFinal.moyensExistences.partie1.nbRepasJour)  
setOrigineAide(jsonFinal.moyensExistences.partie1.origineAide.split('#')[1])  
setSuperficieExploite(jsonFinal.moyensExistences.partie1.superficieExploite)  
setSuperficieTerrePossedee(jsonFinal.moyensExistences.partie1.superficieTerrePossedee)  
setSuperficieRente(jsonFinal.moyensExistences.partie1.superficieRente)  
setSuperficieVivriere(jsonFinal.moyensExistences.partie1.superficieVivriere)  

setCamelins(jsonFinal.moyensExistences.partie2?.camelins)
setAutres(jsonFinal.moyensExistences.partie2?.autres)
setBovins(jsonFinal.moyensExistences.partie2?.bovins)
setCaprins(jsonFinal.moyensExistences.partie2?.caprins)
setEquins(jsonFinal.moyensExistences.partie2?.equins)
setAsins(jsonFinal.moyensExistences.partie2?.asins)
setNbAnimaux(jsonFinal.moyensExistences.partie2?.nbAnimaux)
setOvins(jsonFinal.moyensExistences.partie2?.ovins)
setPorcins(jsonFinal.moyensExistences.partie2?.porcins)
setPossedeAnimaux(jsonFinal.moyensExistences.partie2?.possedeAnimaux.split('#')[1])
setVolailles(jsonFinal.moyensExistences.partie2?.volailles)
setMouton(jsonFinal.moyensExistences.partie2?.mouton)
setVache(jsonFinal.moyensExistences.partie2?.vache)

setBienPro(jsonFinal.possessionDeBiens.biensProductifs.bienPro)

setTracteur(jsonFinal.possessionDeBiens.biensProductifs.tracteur)
setAnimauxTraie(jsonFinal.possessionDeBiens.biensProductifs.animauxTraie)
setBrouette(jsonFinal.possessionDeBiens.biensProductifs.brouette)
setCamionnette(jsonFinal.possessionDeBiens.biensProductifs.camionnette)
setCharette(jsonFinal.possessionDeBiens.biensProductifs.charette)
setCharue(jsonFinal.possessionDeBiens.biensProductifs.charue)
setGroupeMotoPompe(jsonFinal.possessionDeBiens.biensProductifs.groupeMotoPompe)
setHoueAsineEtoile(jsonFinal.possessionDeBiens.biensProductifs.houeAsineEtoile)
setMachineCoudre(jsonFinal.possessionDeBiens.biensProductifs.machineCoudre)
setMulticulteur(jsonFinal.possessionDeBiens.biensProductifs.multiculteur)
setPanneauxSolaires(jsonFinal.possessionDeBiens.biensProductifs.panneauxSolaires)
setPetitEquimentAgricole(jsonFinal.possessionDeBiens.biensProductifs.petitEquipementAgricole)
setPompeManuelle(jsonFinal.possessionDeBiens.biensProductifs.pompeManuelle)
setPoussePousse(jsonFinal.possessionDeBiens.biensProductifs.poussePousse)
setPulverisateur(jsonFinal.possessionDeBiens.biensProductifs.pulverisateur)
setRefrigerateurCongelateur(jsonFinal.possessionDeBiens.biensProductifs.refrigerateurCongelateur)
setSemoir(jsonFinal.possessionDeBiens.biensProductifs.semoir)
setTricycleUtilitaire(jsonFinal.possessionDeBiens.biensProductifs.tricyleUtilitaire)
setMachineLaver(jsonFinal.possessionDeBiens.biensProductifs.machineALaver)
setPersonneTravail(jsonFinal.possessionDeBiens.biensProductifs.personnesQuiTravail)



setOrdi(jsonFinal.possessionDeBiens.biensNonProductifs.possedeOrdi.split('#')[1])
setMicroOnde(jsonFinal.possessionDeBiens.biensNonProductifs.microOnde)
setMineur(jsonFinal.possessionDeBiens.biensNonProductifs.enfantsZeroQuatorze)
setVentilateur(jsonFinal.possessionDeBiens.biensNonProductifs.ventilateurBrasseur)



setAuto(jsonFinal.possessionDeBiens.biensNonProductifs.auto)
setBienNonPro(jsonFinal.possessionDeBiens.biensNonProductifs.bienNonPro)

setClimatiseur(jsonFinal.possessionDeBiens.biensNonProductifs.climatiseur)
setCuisiniere(jsonFinal.possessionDeBiens.biensNonProductifs.cuisiniere)
setDecodeur(jsonFinal.possessionDeBiens.biensNonProductifs.decodeur)
setFoyerAmeliore(jsonFinal.possessionDeBiens.biensNonProductifs.foyerAmeliore)
setMatelas(jsonFinal.possessionDeBiens.biensNonProductifs.matelas)
setMoto(jsonFinal.possessionDeBiens.biensNonProductifs.moto)
setPlaqueSolaire(jsonFinal.possessionDeBiens.biensNonProductifs.plaqueSolaire)
setPosteRadio(jsonFinal.possessionDeBiens.biensNonProductifs.posteRadio)
setTelephoneMobil(jsonFinal.possessionDeBiens.biensNonProductifs.telephoneMobil)
setTelevision(jsonFinal.possessionDeBiens.biensNonProductifs.television)
setVelo(jsonFinal.possessionDeBiens.biensNonProductifs.velo)

setAssuranceMaladie(jsonFinal.serviceSociauDeBase.assuranceMaladie.split('#')[1])
setMutuelleSante(jsonFinal.serviceSociauDeBase.mutuelleSante.split('#')[1])
setPremierRecoursEnfant(jsonFinal.serviceSociauDeBase.premierRecoursEnfants.split('#')[1])
setPremierRecoursMembre(jsonFinal.serviceSociauDeBase.premierRecoursMembre.split('#')[1])

setRaisonSante(jsonFinal.serviceSociauDeBase.raisonsSante.replace('#','').replace('#','').replace('#','').replace('#','').replace('1','').replace('2','').replace('3','').replace('4',''))

setRaisonEducation(jsonFinal.serviceSociauDeBase.raisonsEduction.replace('#','').replace('#','').replace('#','').replace('#','').replace('1','').replace('2','').replace('3','').replace('4',''))
setSatisfactionBesionEducation(jsonFinal.serviceSociauDeBase.satisfactionBesionEducation.split('#')[1])
setSatisfactionBesionSante(jsonFinal.serviceSociauDeBase.satisfactionBesionSante.split('#')[1])


  }

  const actionNew = async () => {
  let realm: Realm | undefined;
  try {
    const key = await getRealmKey2();
    realm = await Realm.open({
      path: "rsucollecte.realm",
      encryptionKey: new Uint8Array(key),
    });

    const codeMenage = auth?.menageCourant.code;

    // 🛠️ Fonction utilitaire pour copier les données Realm
    const fetchSection = (name: string, removeNumero = true) => {
      return realm
        .objects(name)
        .filtered(`numeroMenage == '${codeMenage}'`)
        .map((obj: any) => {
          const copy = { ...obj.toJSON?.() || obj }; // si Realm supporte .toJSON
          if (removeNumero) delete copy.numeroMenage;
          return copy;
        });
    };

    // 📦 Récupérer les sections en une seule ligne chacune
    const dateDebutCopy = fetchSection("date_debut");
    const section1Copy = fetchSection("section1");
    const section2Copy = fetchSection("section2");
    const section3_1Copy = fetchSection("section3_1", false);
    const section3_2Copy = fetchSection("section3_2", false);
    const section4Copy = fetchSection("section4");
    const section5_1Copy = fetchSection("section5_1");
    const section5_2Copy = fetchSection("section5_2");
    const section6_1Copy = fetchSection("section6_1");
    const section6_2Copy = fetchSection("section6_2");
    const section7Copy = fetchSection("section7");
    const section8Copy = fetchSection("section8");
    const dateFinCopy = fetchSection("date_fin");

    // 👥 Construire les membres (match section3_1 et section3_2)
    const membres = section3_1Copy.map((s1, i) => {
      const s2 = section3_2Copy.find(
        (s2) =>
          s2.numeroMenage === s1.numeroMenage &&
          s2.numeroOrdre === s1.numeroOrdre
      );
      return s2 ? { key: i, partie1: s1, partie2: s2 } : null;
    }).filter(Boolean);

    // 🔄 Mise à jour de la taille
    realm.write(() => {
      const exist2: any = realm
        .objects("section1")
        .filtered(`numeroMenage=='${codeMenage}'`);
      if (exist2.length > 0) {
        exist2[0].taille = membres.length.toString();
      }
    });
 loadMembers(realm)
    // 📦 Construire le JSON final
    const jsonFinal = {
      version: 3.0,
      codeMenage: codeMenage,
      debut: dateDebutCopy[0],
      renseignementsDeControle: section2Copy,
      identificationDuMenage: {
        ...(section1Copy[0] || {}),
        taille: membres.length.toString(),
      },
      membres,
      logementEauAssainissement: section4Copy[0],
      moyensExistences: {
        partie1: section5_1Copy[0],
        partie2: section5_2Copy[0],
      },
      possessionDeBiens: {
        biensProductifs: section6_1Copy[0],
        biensNonProductifs: section6_2Copy[0],
      },
      serviceSociauDeBase: section7Copy[0],
      generaliteSurLeMenage: section8Copy[0],
      dateFin: dateFinCopy[0],
    };
if(jsonFinal.identificationDuMenage?.latitude==''){
setEdit(false)
}
    // ✅ Sauvegarde dans tes states
    setDataMenage(jsonFinal);
    setMembres(jsonFinal.membres);
    setFormState({
  dateCommencement: jsonFinal.debut?.date?.toString(),
  repondant: jsonFinal.debut?.nomPrenomRepondant,
  lien: jsonFinal.debut?.lienRepondantAvecLeCm,
  heureCommencement: jsonFinal.debut?.heure?.toString(),
  qrcode:jsonFinal.debut?.qrcode?.toString(),
  dateTerminaison: jsonFinal.dateFin?.date?.toString(),
  heureFin: jsonFinal.dateFin?.heure?.toString(),
  longitude: jsonFinal.identificationDuMenage?.longitude,
  latitude: jsonFinal.identificationDuMenage?.latitude,
  precision: jsonFinal.identificationDuMenage?.precision,
  quartier: jsonFinal.identificationDuMenage?.quartier,
  taille: jsonFinal.identificationDuMenage?.taille,

  natureMurBatimentPrincipal: jsonFinal.logementEauAssainissement.natureMurBatimentPrincipal.split('#')[1],
  natureToitureBatimentPrincipal: jsonFinal.logementEauAssainissement.natureToitureBatimentPrincipal.split('#')[1],
  natureSol: jsonFinal.logementEauAssainissement.natureSol.split('#')[1],
  nbPieceLogement: jsonFinal.logementEauAssainissement.nbPieceLogement,
  principalModeEclairage: jsonFinal.logementEauAssainissement.principalModeEclairage.split('#')[1],
  sourceEnergieCuisine: jsonFinal.logementEauAssainissement.sourceEnergieCuisine.split('#')[1],
  statutOcupationLogement: jsonFinal.logementEauAssainissement.statutOcupationLogement.split('#')[1],
  typeAisance: jsonFinal.logementEauAssainissement.typeAisance.split('#')[1],
  typeLogementBatimentPrincipal: jsonFinal.logementEauAssainissement.typeLogementBatimenePrincipal.split('#')[1],
  zoneResidence: jsonFinal.logementEauAssainissement.zoneResidence.split('#')[1],
  principalSourceEauSaisonPluvieuse: jsonFinal.logementEauAssainissement.principalSourceEauSaisonPluvieuse.split('#')[1],
  principalSourceEauSaisonSeche: jsonFinal.logementEauAssainissement.principalSourceEauSaisonSeche.split('#')[1],
  access2: jsonFinal.logementEauAssainissement.accessEauPotableSaisonPluvieuse.split('#')[1],
  access1: jsonFinal.logementEauAssainissement.accessEauPotableSaisonSeche.split('#')[1],
  ordure: jsonFinal.logementEauAssainissement.ordure.split('#')[1],

  observation: jsonFinal.generaliteSurLeMenage.observation,
  explication: jsonFinal.generaliteSurLeMenage.explicationTaille,
  explicationChef: jsonFinal.generaliteSurLeMenage.explicationChef,

  aideRecu: jsonFinal.moyensExistences.partie1.aideRecu.split('#')[1],
  nbRepasJour: jsonFinal.moyensExistences.partie1.nbRepasJour,
  origineAide: jsonFinal.moyensExistences.partie1.origineAide.split('#')[1],
  superficieExploite: jsonFinal.moyensExistences.partie1.superficieExploite,
  superficieTerrePossedee: jsonFinal.moyensExistences.partie1.superficieTerrePossedee,
  superficieRente: jsonFinal.moyensExistences.partie1.superficieRente,
  superficieVivriere: jsonFinal.moyensExistences.partie1.superficieVivriere,

  camelins: jsonFinal.moyensExistences.partie2?.camelins,
  autres: jsonFinal.moyensExistences.partie2?.autres,
  bovins: jsonFinal.moyensExistences.partie2?.bovins,
  caprins: jsonFinal.moyensExistences.partie2?.caprins,
  equins: jsonFinal.moyensExistences.partie2?.equins,
  asins: jsonFinal.moyensExistences.partie2?.asins,
  nbAnimaux: jsonFinal.moyensExistences.partie2?.nbAnimaux,
  ovins: jsonFinal.moyensExistences.partie2?.ovins,
  porcins: jsonFinal.moyensExistences.partie2?.porcins,
  possedeAnimaux: jsonFinal.moyensExistences.partie2?.possedeAnimaux.split('#')[1],
  volailles: jsonFinal.moyensExistences.partie2?.volailles,
  mouton: jsonFinal.moyensExistences.partie2?.mouton,
  vache: jsonFinal.moyensExistences.partie2?.vache,

  bienPro: jsonFinal.possessionDeBiens.biensProductifs.bienPro,
  tracteur: jsonFinal.possessionDeBiens.biensProductifs.tracteur,
  animauxTraie: jsonFinal.possessionDeBiens.biensProductifs.animauxTraie,
  brouette: jsonFinal.possessionDeBiens.biensProductifs.brouette,
  camionnette: jsonFinal.possessionDeBiens.biensProductifs.camionnette,
  charette: jsonFinal.possessionDeBiens.biensProductifs.charette,
  charue: jsonFinal.possessionDeBiens.biensProductifs.charue,
  groupeMotoPompe: jsonFinal.possessionDeBiens.biensProductifs.groupeMotoPompe,
  houeAsineEtoile: jsonFinal.possessionDeBiens.biensProductifs.houeAsineEtoile,
  machineCoudre: jsonFinal.possessionDeBiens.biensProductifs.machineCoudre,
  multiculteur: jsonFinal.possessionDeBiens.biensProductifs.multiculteur,
  panneauxSolaires: jsonFinal.possessionDeBiens.biensProductifs.panneauxSolaires,
  petitEquipementAgricole: jsonFinal.possessionDeBiens.biensProductifs.petitEquipementAgricole,
  pompeManuelle: jsonFinal.possessionDeBiens.biensProductifs.pompeManuelle,
  poussePousse: jsonFinal.possessionDeBiens.biensProductifs.poussePousse,
  pulverisateur: jsonFinal.possessionDeBiens.biensProductifs.pulverisateur,
  refrigerateurCongelateur: jsonFinal.possessionDeBiens.biensProductifs.refrigerateurCongelateur,
  semoir: jsonFinal.possessionDeBiens.biensProductifs.semoir,
  tricycleUtilitaire: jsonFinal.possessionDeBiens.biensProductifs.tricyleUtilitaire,
  machineLaver: jsonFinal.possessionDeBiens.biensProductifs.machineALaver,
  personneTravail: jsonFinal.possessionDeBiens.biensProductifs.personnesQuiTravail,

  ordi: jsonFinal.possessionDeBiens.biensNonProductifs.possedeOrdi.split('#')[1],
  microOnde: jsonFinal.possessionDeBiens.biensNonProductifs.microOnde,
  mineur: jsonFinal.possessionDeBiens.biensNonProductifs.enfantsZeroQuatorze,
  ventilateur: jsonFinal.possessionDeBiens.biensNonProductifs.ventilateurBrasseur,
  auto: jsonFinal.possessionDeBiens.biensNonProductifs.auto,
  bienNonPro: jsonFinal.possessionDeBiens.biensNonProductifs.bienNonPro,
  climatiseur: jsonFinal.possessionDeBiens.biensNonProductifs.climatiseur,
  cuisiniere: jsonFinal.possessionDeBiens.biensNonProductifs.cuisiniere,
  decodeur: jsonFinal.possessionDeBiens.biensNonProductifs.decodeur,
  foyerAmeliore: jsonFinal.possessionDeBiens.biensNonProductifs.foyerAmeliore,
  matelas: jsonFinal.possessionDeBiens.biensNonProductifs.matelas,
  moto: jsonFinal.possessionDeBiens.biensNonProductifs.moto,
  plaqueSolaire: jsonFinal.possessionDeBiens.biensNonProductifs.plaqueSolaire,
  posteRadio: jsonFinal.possessionDeBiens.biensNonProductifs.posteRadio,
  telephoneMobil: jsonFinal.possessionDeBiens.biensNonProductifs.telephoneMobil,
  television: jsonFinal.possessionDeBiens.biensNonProductifs.television,
  velo: jsonFinal.possessionDeBiens.biensNonProductifs.velo,

  assuranceMaladie: jsonFinal.serviceSociauDeBase.assuranceMaladie.split('#')[1],
  mutuelleSante: jsonFinal.serviceSociauDeBase.mutuelleSante.split('#')[1],
  premierRecoursEnfant: jsonFinal.serviceSociauDeBase.premierRecoursEnfants.split('#')[1],
  premierRecoursMembre: jsonFinal.serviceSociauDeBase.premierRecoursMembre.split('#')[1],
  raisonSante: jsonFinal.serviceSociauDeBase.raisonsSante.replace(/[#1234]/g, ""),
  raisonEducation: jsonFinal.serviceSociauDeBase.raisonsEduction.replace(/[#1234]/g, ""),
  satisfactionBesionEducation: jsonFinal.serviceSociauDeBase.satisfactionBesionEducation.split('#')[1],
  satisfactionBesionSante: jsonFinal.serviceSociauDeBase.satisfactionBesionSante.split('#')[1],
});

    /*setDateCommencement(jsonFinal.debut?.date?.toString());
    setRepondant(jsonFinal.debut?.nomPrenomRepondant);
    setLien(jsonFinal.debut?.lienRepondantAvecLeCm);
    setHeurCommencement(jsonFinal.debut?.heure?.toString());
    setDateTerminaison(jsonFinal.dateFin?.date?.toString());
    setHeureFin(jsonFinal.dateFin?.heure?.toString());
    setLongitude(jsonFinal.identificationDuMenage?.longitude);
    setLatitude(jsonFinal.identificationDuMenage?.latitude);
    setPrecision(jsonFinal.identificationDuMenage?.precision);
    setQuartier(jsonFinal.identificationDuMenage?.quartier);
    setTaille(jsonFinal.identificationDuMenage?.taille);

setNatureMurBatimentPrincipal(jsonFinal.logementEauAssainissement.natureMurBatimentPrincipal.split('#')[1])
setNatureToitureBatimentPrincipal(jsonFinal.logementEauAssainissement.natureToitureBatimentPrincipal.split('#')[1])
setNatureSol(jsonFinal.logementEauAssainissement.natureSol.split('#')[1])
setNbPieceLogement(jsonFinal.logementEauAssainissement.nbPieceLogement)
setPrincipalModeEclairage(jsonFinal.logementEauAssainissement.principalModeEclairage.split('#')[1])
setSourceEnergieCuisine(jsonFinal.logementEauAssainissement.sourceEnergieCuisine.split('#')[1])
setStatutOcupationLogement(jsonFinal.logementEauAssainissement.statutOcupationLogement.split('#')[1])
setTypeAisance(jsonFinal.logementEauAssainissement.typeAisance.split('#')[1])
setTypeLogementBatimentPrincipal(jsonFinal.logementEauAssainissement.typeLogementBatimenePrincipal.split('#')[1])
setZoneResidence(jsonFinal.logementEauAssainissement.zoneResidence.split('#')[1])
setPrincipalSourceEauSaisonPluvieuse(jsonFinal.logementEauAssainissement.principalSourceEauSaisonPluvieuse.split('#')[1])
setPrincipalSourceEauSaisonSeche(jsonFinal.logementEauAssainissement.principalSourceEauSaisonSeche.split('#')[1])
setAccess2(jsonFinal.logementEauAssainissement.accessEauPotableSaisonPluvieuse.split('#')[1])
setAccess1(jsonFinal.logementEauAssainissement.accessEauPotableSaisonSeche.split('#')[1])
setOrdure(jsonFinal.logementEauAssainissement.ordure.split('#')[1])

setObservation(jsonFinal.generaliteSurLeMenage.observation)
setExplication(jsonFinal.generaliteSurLeMenage.explicationTaille)
setExplicationChef(jsonFinal.generaliteSurLeMenage.explicationChef)





setAideRecu(jsonFinal.moyensExistences.partie1.aideRecu.split('#')[1])  

setNbRepasJour(jsonFinal.moyensExistences.partie1.nbRepasJour)  
setOrigineAide(jsonFinal.moyensExistences.partie1.origineAide.split('#')[1])  
setSuperficieExploite(jsonFinal.moyensExistences.partie1.superficieExploite)  
setSuperficieTerrePossedee(jsonFinal.moyensExistences.partie1.superficieTerrePossedee)  
setSuperficieRente(jsonFinal.moyensExistences.partie1.superficieRente)  
setSuperficieVivriere(jsonFinal.moyensExistences.partie1.superficieVivriere)  

setCamelins(jsonFinal.moyensExistences.partie2?.camelins)
setAutres(jsonFinal.moyensExistences.partie2?.autres)
setBovins(jsonFinal.moyensExistences.partie2?.bovins)
setCaprins(jsonFinal.moyensExistences.partie2?.caprins)
setEquins(jsonFinal.moyensExistences.partie2?.equins)
setAsins(jsonFinal.moyensExistences.partie2?.asins)
setNbAnimaux(jsonFinal.moyensExistences.partie2?.nbAnimaux)
setOvins(jsonFinal.moyensExistences.partie2?.ovins)
setPorcins(jsonFinal.moyensExistences.partie2?.porcins)
setPossedeAnimaux(jsonFinal.moyensExistences.partie2?.possedeAnimaux.split('#')[1])
setVolailles(jsonFinal.moyensExistences.partie2?.volailles)
setMouton(jsonFinal.moyensExistences.partie2?.mouton)
setVache(jsonFinal.moyensExistences.partie2?.vache)

setBienPro(jsonFinal.possessionDeBiens.biensProductifs.bienPro)

setTracteur(jsonFinal.possessionDeBiens.biensProductifs.tracteur)
setAnimauxTraie(jsonFinal.possessionDeBiens.biensProductifs.animauxTraie)
setBrouette(jsonFinal.possessionDeBiens.biensProductifs.brouette)
setCamionnette(jsonFinal.possessionDeBiens.biensProductifs.camionnette)
setCharette(jsonFinal.possessionDeBiens.biensProductifs.charette)
setCharue(jsonFinal.possessionDeBiens.biensProductifs.charue)
setGroupeMotoPompe(jsonFinal.possessionDeBiens.biensProductifs.groupeMotoPompe)
setHoueAsineEtoile(jsonFinal.possessionDeBiens.biensProductifs.houeAsineEtoile)
setMachineCoudre(jsonFinal.possessionDeBiens.biensProductifs.machineCoudre)
setMulticulteur(jsonFinal.possessionDeBiens.biensProductifs.multiculteur)
setPanneauxSolaires(jsonFinal.possessionDeBiens.biensProductifs.panneauxSolaires)
setPetitEquimentAgricole(jsonFinal.possessionDeBiens.biensProductifs.petitEquipementAgricole)
setPompeManuelle(jsonFinal.possessionDeBiens.biensProductifs.pompeManuelle)
setPoussePousse(jsonFinal.possessionDeBiens.biensProductifs.poussePousse)
setPulverisateur(jsonFinal.possessionDeBiens.biensProductifs.pulverisateur)
setRefrigerateurCongelateur(jsonFinal.possessionDeBiens.biensProductifs.refrigerateurCongelateur)
setSemoir(jsonFinal.possessionDeBiens.biensProductifs.semoir)
setTricycleUtilitaire(jsonFinal.possessionDeBiens.biensProductifs.tricyleUtilitaire)
setMachineLaver(jsonFinal.possessionDeBiens.biensProductifs.machineALaver)
setPersonneTravail(jsonFinal.possessionDeBiens.biensProductifs.personnesQuiTravail)



setOrdi(jsonFinal.possessionDeBiens.biensNonProductifs.possedeOrdi.split('#')[1])
setMicroOnde(jsonFinal.possessionDeBiens.biensNonProductifs.microOnde)
setMineur(jsonFinal.possessionDeBiens.biensNonProductifs.enfantsZeroQuatorze)
setVentilateur(jsonFinal.possessionDeBiens.biensNonProductifs.ventilateurBrasseur)



setAuto(jsonFinal.possessionDeBiens.biensNonProductifs.auto)
setBienNonPro(jsonFinal.possessionDeBiens.biensNonProductifs.bienNonPro)

setClimatiseur(jsonFinal.possessionDeBiens.biensNonProductifs.climatiseur)
setCuisiniere(jsonFinal.possessionDeBiens.biensNonProductifs.cuisiniere)
setDecodeur(jsonFinal.possessionDeBiens.biensNonProductifs.decodeur)
setFoyerAmeliore(jsonFinal.possessionDeBiens.biensNonProductifs.foyerAmeliore)
setMatelas(jsonFinal.possessionDeBiens.biensNonProductifs.matelas)
setMoto(jsonFinal.possessionDeBiens.biensNonProductifs.moto)
setPlaqueSolaire(jsonFinal.possessionDeBiens.biensNonProductifs.plaqueSolaire)
setPosteRadio(jsonFinal.possessionDeBiens.biensNonProductifs.posteRadio)
setTelephoneMobil(jsonFinal.possessionDeBiens.biensNonProductifs.telephoneMobil)
setTelevision(jsonFinal.possessionDeBiens.biensNonProductifs.television)
setVelo(jsonFinal.possessionDeBiens.biensNonProductifs.velo)

setAssuranceMaladie(jsonFinal.serviceSociauDeBase.assuranceMaladie.split('#')[1])
setMutuelleSante(jsonFinal.serviceSociauDeBase.mutuelleSante.split('#')[1])
setPremierRecoursEnfant(jsonFinal.serviceSociauDeBase.premierRecoursEnfants.split('#')[1])
setPremierRecoursMembre(jsonFinal.serviceSociauDeBase.premierRecoursMembre.split('#')[1])
setRaisonSante(jsonFinal.serviceSociauDeBase.raisonsSante.replace('#','').replace('#','').replace('#','').replace('#','').replace('1','').replace('2','').replace('3','').replace('4',''))

setRaisonEducation(jsonFinal.serviceSociauDeBase.raisonsEduction.replace('#','').replace('#','').replace('#','').replace('#','').replace('1','').replace('2','').replace('3','').replace('4',''))
setSatisfactionBesionEducation(jsonFinal.serviceSociauDeBase.satisfactionBesionEducation.split('#')[1])
setSatisfactionBesionSante(jsonFinal.serviceSociauDeBase.satisfactionBesionSante.split('#')[1])*/
     console.log("Moyen existence====> ",jsonFinal.logementEauAssainissement)

    console.log("✅ Action terminée avec succès.");
  } catch (err) {
    console.error("❌ Erreur dans action:", err);
  } finally {
    realm?.close();
    setGetIng(true);
  }
};



  
    useFocusEffect(
      React.useCallback(() => {
        setGetIng(false);
        actionNew();
      }, [auth?.menageCourant?.code]),
    );

    useEffect(() => {
       getAgence()
       getTaille()
       getCredentials()
     
     
     
     
    
    }, []);

    useEffect(()=>{
        navigation.setOptions({headerRight: () => (
            <Button
              onPress={() =>   auth?.logout()}
              title="DECONNEXION"
              color="red"
            />
          )})
      
    
    },[])

   
    const openSection = (screen: string) => {
      auth?.editionEdit('Oui');
      navigation.navigate(screen);
    };

    const addMember = async () => {
      auth?.editionEdit('Oui');
      auth?.numeroOrdreCourantNull();
      await AsyncStorage.setItem('wuri', '');
      navigation.navigate('Membres du ménage (1/2)');
    };

    const inspectSystematicPayload = async (ids?: {
      localHouseholdId?: string;
      localConcessionId?: string;
    }) => {
      if (!__DEV__) return;
      const contractTemplate = createSystematicCollectionContractTemplate();
      setSystematicPayloadPreview(JSON.stringify(contractTemplate, null, 2));
      setSystematicPayloadPreviewErrors([]);
      let realm: Realm | undefined;
      try {
        const currentHousehold = auth?.menageCourant;
        const isLocalHousehold = currentHousehold?.source === HOUSEHOLD_SOURCES.LOCAL;
        const localHouseholdId = ids?.localHouseholdId ||
          (isLocalHousehold ? String(currentHousehold?.localHouseholdId || currentHousehold?.code || '') : '');
        const localConcessionId = ids?.localConcessionId ||
          String(currentHousehold?.localConcessionId || '');
        if (!localHouseholdId && !localConcessionId) {
          throw new SystematicPayloadBuildError(
            'Aucun localHouseholdId ou localConcessionId réel n’est disponible.',
          );
        }

        const key = await getRealmKey2();
        realm = await Realm.open({
          path: 'rsucollecte.realm',
          encryptionKey: new Uint8Array(key),
        });
        const previewIssues: string[] = [];
        const payload: any = buildSystematicCollectionPayloadFromRealm(realm, {
          localHouseholdId: localHouseholdId || undefined,
          localConcessionId: localConcessionId || undefined,
        }, {preview: true, previewIssues});
        const validation = validateSystematicCollectionPayload(payload);
        const inspectionErrors = Array.from(new Set([
          ...previewIssues,
          ...validation.errors,
        ]));
        const scenario = payload.finAnticipee?.motif || 'COLLECTE_NORMALE';
        const summary = {
          scenario,
          localHouseholdId: payload.menage?.localHouseholdId || null,
          localConcessionId: payload.concession?.localConcessionId || null,
          versionContrat: payload.versionContrat,
          valid: validation.valid,
          errorsLength: inspectionErrors.length,
          errors: inspectionErrors,
          membres: payload.membres?.length || 0,
          sectionsPresentes: payload.sections !== null,
          calculsPresents: payload.calculs !== null,
        };

        const inspectionJson = JSON.stringify(payload, null, 2);
        console.info('[SYSTEMATIQUE V1] Résumé inspection', summary);
        console.info('[SYSTEMATIQUE V1] Payload complet', inspectionJson);
        setSystematicPayloadPreview(inspectionJson);
        setSystematicPayloadPreviewErrors(inspectionErrors);
        if (inspectionErrors.length > 0) console.error('[SYSTEMATIQUE V1] Validation échouée', inspectionErrors);
        Alert.alert(
          'Contrat mobile complet affiché',
          `${scenario}\nVersion : ${payload.versionContrat}\nAnomalies des données courantes : ${inspectionErrors.length}`,
        );
      } catch (error: any) {
        const buildErrors = error instanceof SystematicPayloadBuildError
          ? error.errors
          : [String(error?.message || error)];
        setSystematicPayloadPreviewErrors(buildErrors);
        console.error('[SYSTEMATIQUE V1] Construction impossible', buildErrors);
        Alert.alert(
          'Contrat complet affiché',
          `Le modèle du contrat reste consultable. Les données courantes contiennent ${buildErrors.length} anomalie(s).`,
        );
      } finally {
        realm?.close();
      }
    };

    useEffect(() => {
      if (!__DEV__) return;
      (globalThis as any).__inspectSystematicCollectionPayload = inspectSystematicPayload;
      return () => {
        delete (globalThis as any).__inspectSystematicCollectionPayload;
      };
    }, [auth?.menageCourant?.localHouseholdId, auth?.menageCourant?.localConcessionId]);

    const finishCollection = async () => {
      if (chargement) {
        return;
      }

      setChargement(true);
      let realm: Realm | undefined;

      try {
        const registeredMemberCount = Array.isArray(membres) ? membres.length : 0;
        if (registeredMemberCount === 0) {
          Alert.alert(
            'Membre requis',
            'Veuillez enregistrer au moins un membre dans le ménage.',
          );
          return;
        }

        if (
          pas > 0 &&
          formState.premierRecoursEnfants === "Pas d'enfants de 0-5 ans"
        ) {
          Alert.alert(
            'Information incohérente',
            'Le ménage possède des enfants de 0 à 5 ans. Veuillez rectifier la question S7Q5.',
          );
          return;
        }

        const householdCode = String(auth?.menageCourant?.code || '');
        if (!householdCode) {
          throw new Error('Code ménage introuvable');
        }

        const key = await getRealmKey2();
        realm = new Realm({
          path: 'rsucollecte.realm',
          encryptionKey: new Uint8Array(key),
        });

        const completedHouseholds = realm
          .objects('menage_enquete')
          .filtered('code == $0', householdCode);
        const householdHead = realm
          .objects<any>('section3_1')
          .filtered(
            'numeroMenage == $0 AND numeroOrdre == $1',
            householdCode,
            '1',
          )[0];

        if (!householdHead) {
          throw new Error('Chef de ménage introuvable');
        }

        realm.write(() => {
          if (completedHouseholds.length === 0) {
            realm?.create('menage_enquete', {code: householdCode});
          }

          const localHouseholdId = String(
            auth?.menageCourant?.localHouseholdId || householdCode,
          );
          const localHousehold = realm?.objectForPrimaryKey<any>(
            'menages',
            localHouseholdId,
          );
          if (localHousehold) {
            localHousehold.nomRepondant = String(householdHead.nom || '').trim();
            localHousehold.prenomRepondant = String(
              householdHead.prenom || '',
            ).trim();
            localHousehold.surnomRepondant = String(
              householdHead.surnom || '',
            ).trim();
            localHousehold.telRepondant = String(
              householdHead.telephone || '',
            ).trim();
            localHousehold.statutLocal = HOUSEHOLD_LOCAL_STATUSES.TERMINE;
            localHousehold.dateDerniereModification = new Date().toISOString();
          }
        });

        await saveLocaliteEdition(auth?.localiteCourante?.codeLocalite);
        navigation.navigate('Accueil');
        Alert.alert(
          'Collecte terminée',
          'Le ménage est disponible dans l’onglet Edition tant qu’il n’est pas envoyé.',
        );
      } catch (error) {
        console.error('Impossible de terminer la collecte', error);
        Alert.alert(
          'Erreur',
          "Le ménage n'a pas pu être enregistré. Veuillez réessayer.",
        );
      } finally {
        realm?.close();
        setChargement(false);
      }
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent}>
            {!getIng ?(<View style={{flexDirection:"row",justifyContent:'center',alignItems:'center',alignContent:'center',marginTop:300}}>
                <Text style={{color:'black',textAlign:'center',fontSize:20}}>Chargement...</Text>
                <ActivityIndicator size={70} color='red' />
            </View>):(<View>
                <View style={styles.container}>
            <Text style={styles.tText}>Date et heure de début d'enregistrement</Text>
          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Date  :   <Text style={styles.data}>{formState.dateCommencement}</Text></Text>
              <Text style={styles.label}>Heure  :   <Text style={styles.data}>{formState.heureCommencement}</Text></Text>


          </View>

          <View style={styles.container}>
            <Text style={styles.tText}>Répondant aux questions</Text>
          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Nom et prénom  :   <Text style={styles.data}>{formState.repondant}</Text></Text>


          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Lien avec le chef de ménage  :   <Text style={styles.data}>{formState.lien?.split("#")[1]}</Text></Text>


          </View>
          <SummaryFooter
            label="Modifier le début et le répondant"
            onEdit={() => openSection("Date et heure de début d'enrégistrement")}
          />
          <View style={styles.container}>
            <Text style={styles.tText}>Identification du ménage</Text>
          </View>
          <View style={styles.container2}>
              {agence=="ISSP" ?(<View>
                <Text style={styles.label}>Quartier  :   <Text style={styles.data}>{formState.quartier}</Text></Text></View>):(null)}
              <Text style={styles.label}>Taille à la collecte  :   <Text style={styles.data}>{formState.taille}</Text></Text>

              
          </View>
           <View style={styles.container2}>
            <Text style={styles.label}>Code :   <Text style={styles.data}>{formState.qrcode}</Text></Text>

              
          </View>
          {loading2?(<ActivityIndicator size={50}  color='red'/>):(null)}
         
        { agence=="ISSP"?(<View><View style={styles.container2}>
          <Text style={styles.label}>Longitude  :   <Text style={styles.data}>{Number(formState.longitude)}</Text></Text>
          <Text style={styles.label}>Latitude  :   <Text style={styles.data}>{Number(formState.latitude)}</Text></Text>



          </View>

          <View style={styles.container2}>
    
          <Text style={styles.label}>Precision  :   <Text style={styles.data}>{Number(formState.precision)} mètres</Text></Text>


          </View>
          {!edit?(<>
              <View style={{alignItems:'center',flexDirection:'row',marginTop:10,marginBottom:5}}>
                <Text style={styles.label}> Reprendre les coordonnées :</Text>
              <TouchableOpacity onPress={()=>{
                refreshGps()
              }}>
                  <AntDesign style={{paddingLeft:30}} color="black" name="retweet" size={30} />

              </TouchableOpacity>
              </View>
              
              </>):(null)}
            </View>):(null)  
      


              }
              <SummaryFooter
                label="Modifier l'identification"
                onEdit={() => openSection("Identification du ménage")}
              />

         

          <View style={styles.container}>
              
              <Text style={styles.tText}>Caractéristiques des membres du ménage</Text>
              </View>
              <View >
              <FlatList  
              scrollEnabled={false} 
                    data={membres}  
                    renderItem={({item}) =>  
                    <View style={{borderBottomWidth:1,borderBottomColor:'#4169e1'}}>
   
                    <TouchableOpacity
                    
                    onPress={()=>{
                        auth?.editionEdit("Oui")
                        auth?.numeroOrdreCourantEdit(item.partie1.numeroOrdre)
                        navigation.navigate('Membres du ménage (1/2)')
                        //Alert.alert("Implementation en cours")
                    }}>
                         <Text style={{ textAlign:'center',
                            fontSize:18,
                            fontFamily:fonts.Bold,
                            color:'black'}} 
                              >{item.partie1.numeroOrdre} {item.partie1.nom} {item.partie1.prenom}</Text>
                               
                    </TouchableOpacity>
                    </View>
                    
                       }  
               
                />
              <SummaryFooter
                label="Modifier les membres"
                onEdit={() => openSection("Liste des membres")}
                onAdd={addMember}
              />
          </View>
       

          <SummaryCard
            title="Logement, eau et assainissement"
            subtitle="Cadre de vie et accès aux services essentiels">
            <SummaryGroup title="Cadre de vie">
              {agence==="ISSP" ? <SummaryRow label="Zone de résidence" value={formState.zoneResidence} /> : null}
              {agence==="ISSP" ? <SummaryRow label="Type de logement" value={formState.typeLogementBatimentPrincipal} /> : null}
              <SummaryRow label="Statut d'occupation" value={formState.statutOcupationLogement} />
              {agence==="ISSP" ? <SummaryRow label="Nombre de pièces" value={formState.nbPieceLogement} /> : null}
            </SummaryGroup>
            <SummaryGroup title="Eau">
              {agence==="ISSP" ? <SummaryRow label="Source en saison sèche" value={formState.principalSourceEauSaisonSeche} /> : null}
              {agence==="ISSP" ? <SummaryRow label="Accès à l'eau potable en saison sèche" value={formState.access1} badge /> : null}
              <SummaryRow label="Source en saison pluvieuse" value={formState.principalSourceEauSaisonPluvieuse} />
              <SummaryRow label="Accès à l'eau potable en saison pluvieuse" value={formState.access2} badge />
            </SummaryGroup>
            {agence==="ISSP" ? <SummaryGroup title="Construction">
              <SummaryRow label="Nature des murs" value={formState.natureMurBatimentPrincipal} />
              <SummaryRow label="Nature de la toiture" value={formState.natureToitureBatimentPrincipal} />
              <SummaryRow label="Nature du sol" value={formState.natureSol} />
            </SummaryGroup> : null}
            {agence==="ISSP" ? <SummaryGroup title="Services essentiels">
              <SummaryRow label="Mode d'éclairage" value={formState.principalModeEclairage} />
              <SummaryRow label="Type d'aisance" value={formState.typeAisance} />
              <SummaryRow label="Énergie pour la cuisine" value={formState.sourceEnergieCuisine} />
              <SummaryRow label="Gestion des ordures" value={formState.ordure} />
            </SummaryGroup> : null}
            <SummaryFooter
              label="Modifier le logement"
              onEdit={() => openSection("Logement,eau et assainissement")}
            />
          </SummaryCard>

          <View style={styles.container}>
            <Text style={styles.tText}>Moyens d'existence</Text>
          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Superficie de terre possedée  :   <Text style={styles.data}>{formState.superficieTerrePossedee} ha</Text></Text>
              <Text style={styles.label}>Superficie exploitée  :   <Text style={styles.data}>{formState.superficieExploite} ha</Text></Text>
             


          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Superficie de rente  :   <Text style={styles.data}>{formState.superficieRente} ha</Text></Text>
              <Text style={styles.label}>Superficie vivrière  :   <Text style={styles.data}>{formState.superficieVivriere} ha</Text></Text>           
          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Repas par jour  :   <Text style={styles.data}>{formState.nbRepasJour}</Text></Text>
              <Text style={styles.label}>Aide reçu ?  :   <Text style={styles.data}>{formState.aideRecu}</Text></Text>  
              {formState.aideRecu=="Oui" ?(<Text style={styles.label}>Origine de l'aide  :   <Text style={styles.data}>{formState.origineAide}</Text></Text>):(null)}         

          </View>


         


          <View style={styles.container2}>
              <Text style={styles.label}>Le ménage possède t-il des animaux ?  :   <Text style={styles.data}>{formState.possedeAnimaux}</Text></Text>

          </View>
          { (agence=="ISSP" && formState.possedeAnimaux=="Oui") ? (
              <View>
          <View style={styles.container2}>
              <Text style={styles.label}>Volaille  :   <Text style={styles.data}>{formState.volailles}</Text></Text>
              <Text style={styles.label}>Porcins  :   <Text style={styles.data}>{formState.porcins}</Text></Text>
              <Text style={styles.label}>Asins  :   <Text style={styles.data}>{formState.asins}</Text></Text>

          </View>
          <View style={styles.container2}>
       <Text style={styles.label}>Ovins  :   <Text style={styles.data}>{formState.ovins}</Text></Text>

       <Text style={styles.label}>Moutons  :   <Text style={styles.data}>{formState.mouton}</Text></Text>

           <Text style={styles.label}>Bovins  :   <Text style={styles.data}>{formState.bovins}</Text></Text>
           <Text style={styles.label}>Vaches  :   <Text style={styles.data}>{formState.vache}</Text></Text>


       </View>
           <View style={styles.container2}>

           <Text style={styles.label}>Equins  :   <Text style={styles.data}>{formState.equins}</Text></Text>
           <Text style={styles.label}>Caprins  :   <Text style={styles.data}>{formState.caprins}</Text></Text>
           <Text style={styles.label}>Camelins  :   <Text style={styles.data}>{formState.camelins}</Text></Text>
           <Text style={styles.label}>Autres  :   <Text style={styles.data}>{formState.autres}</Text></Text>

       </View>
       <View style={styles.container2}>
              <Text style={styles.label}>Nombre d'animaux possedés  :   <Text style={styles.data}>{formState.nbAnimaux}</Text></Text>

          </View>
    
       </View>
          ):(null)}

          <SummaryFooter
            label="Modifier les moyens d'existence"
            onEdit={() => openSection("Moyen d'existence (1/2)")}
          />
          <View style={styles.container}>
            <Text style={styles.tText}>Possession de biens par le ménage</Text>
          </View>
       
          <View style={{borderBottomColor:'#4169e1',borderBottomWidth:1}}>
              <Text style={{textAlign:'center',color:'black',fontSize:20,paddingTop:5}}>Biens productifs</Text>
          </View>
          <View style={styles.container2}>
           <Text style={styles.label}>Brouettes  :   <Text style={styles.data}>{formState.brouette}</Text></Text>
           {agence=="ISSP"?(<View><Text style={styles.label}>Camionnettes  :   <Text style={styles.data}>{formState.camionnette}</Text></Text>
</View>):(null)  
           }
           <Text style={styles.label}>Charettes  :   <Text style={styles.data}>{formState.charette}</Text></Text>
           <Text style={styles.label}>Charues  :   <Text style={styles.data}>{formState.charue}</Text></Text>

       </View>
       <View style={styles.container2}>
           <Text style={styles.label}>Tracteur  :   <Text style={styles.data}>{formState.tracteur}</Text></Text>
           <Text style={styles.label}>Multiculteur  :   <Text style={styles.data}>{formState.multiculteur}</Text></Text>
           <Text style={styles.label}>Semoir  :   <Text style={styles.data}>{formState.semoir}</Text></Text>
           <Text style={styles.label}>Pulverisateur  :   <Text style={styles.data}>{formState.pulverisateur}</Text></Text>

       </View>
       <View style={styles.container2}>
           <Text style={styles.label}>Animaux de traie  :   <Text style={styles.data}>{formState.animauxTraie}</Text></Text>
           <Text style={styles.label}>Pannaux solaires  :   <Text style={styles.data}>{formState.panneauxSolaires}</Text></Text>
           <Text style={styles.label}>Pompe manuelle  :   <Text style={styles.data}>{formState.pompeManuelle}</Text></Text>

       </View>
       <View style={styles.container2}>
           <Text style={styles.label}>Groupe MotoPompe  :   <Text style={styles.data}>{formState.groupeMotoPompe}</Text></Text>
           <Text style={styles.label}>Brouette  :   <Text style={styles.data}>{formState.brouette}</Text></Text>
           <Text style={styles.label}>Machine à coudre  :   <Text style={styles.data}>{formState.machineCoudre}</Text></Text>

       </View>
       <View style={styles.container2}>
       {agence=="ISSP" ?(<View><Text style={styles.label}>Tricycle utilitaire  :   <Text style={styles.data}>{formState.tricyleUtilitaire}</Text></Text>
</View>):(null)
       }

           <Text style={styles.label}>Petits equipements agricoles  :   <Text style={styles.data}>{formState.petitEquipementAgricole}</Text></Text>

       </View>
       <View style={styles.container2}>
       { agence=="ISSP"?(<View><Text style={styles.label}>Refrigérateur/Congelateur  :   <Text style={styles.data}>{formState.refrigerateurCongelateur}</Text></Text>
</View>):(null)
}
           <Text style={styles.label}>Houe Asine/Etoile  :   <Text style={styles.data}>{formState.houeAsineEtoile}</Text></Text>

       </View>

       <View style={styles.container2}>
       {agence=="ISSP"?(<View><Text style={styles.label}>Machines à laver  :   <Text style={styles.data}>{formState.machineLaver}</Text></Text>
</View>):(null)
}
           <Text style={styles.label}>Nombre de personnes qui travaillent  :   <Text style={styles.data}>{formState.personneTravail}</Text></Text>


       </View>
       <View style={styles.container2}>

           <Text style={styles.label}>Nombre de bien productifs  :   <Text style={styles.data}>{formState.bienPro}</Text></Text>


       </View>

          <SummaryFooter
            label="Modifier les biens productifs"
            onEdit={() => openSection("Possession de bien par le ménage (1/2)")}
          />



          <View style={{borderBottomColor:'#4169e1',borderBottomWidth:1}}>
              <Text style={{textAlign:'center',color:'black',fontSize:20,paddingTop:5}}>Biens non productifs</Text>
          </View>
        { agence=="ISSP" ? (<View><View style={styles.container2}>
              <Text style={styles.label}>Auto  :   <Text style={styles.data}>{formState.auto}</Text></Text>
              <Text style={styles.label}>Climatiseur  :   <Text style={styles.data}>{formState.climatiseur}</Text></Text>
              <Text style={styles.label}>Cuisinière  :   <Text style={styles.data}>{formState.cuisiniere}</Text></Text>
              <Text style={styles.label}>Decodeur  :   <Text style={styles.data}>{formState.decodeur}</Text></Text>

          </View></View>):(null)  
          }
          <View style={styles.container2}>
              <Text style={styles.label}>Foyer amelioré  :   <Text style={styles.data}>{formState.foyerAmeliore}</Text></Text>
              <Text style={styles.label}>Matelas  :   <Text style={styles.data}>{formState.matelas}</Text></Text>
              <Text style={styles.label}>Plaque solaire  :   <Text style={styles.data}>{formState.plaqueSolaire}</Text></Text>
             {agence=="ISSP" ?(<View><Text style={styles.label}>Moto  :   <Text style={styles.data}>{formState.moto}</Text></Text>
</View>):(null)} 

          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Poste radio  :   <Text style={styles.data}>{formState.posteRadio}</Text></Text>
              {agence=="ISSP"?(<View><Text style={styles.label}>Telephone mobile  :   <Text style={styles.data}>{formState.telephoneMobil}</Text></Text>
              <Text style={styles.label}>Télévision  :   <Text style={styles.data}>{formState.television}</Text></Text>
              <Text style={styles.label}>Velo  :   <Text style={styles.data}>{formState.velo}</Text></Text>
</View>):(null)
              
}
          </View>
          <View style={styles.container2}>

              <Text style={styles.label}>Nombre de ventilateur/brasseur  :   <Text style={styles.data}>{formState.ventilateur}</Text></Text>
             {agence=="ISSP"? (<View><Text style={styles.label}>Possession d'ordinateur  :   <Text style={styles.data}>{formState.ordi}</Text></Text>
</View>):(null)}

          </View>
          <View style={styles.container2}>
            {agence=="ISSP"?(<View><Text style={styles.label}>Micro-ondes  :   <Text style={styles.data}>{formState.microOnde}</Text></Text>
</View>):(null)}
              <Text style={styles.label}>Nombre de bien non productifs  :   <Text style={styles.data}>{formState.bienNonPro}</Text></Text>

          </View>

          <SummaryFooter
            label="Modifier les biens non productifs"
            onEdit={() => openSection("Possession de bien par le ménage (2/2)")}
          />
          <View style={styles.container}>
            <Text style={styles.tText}>Accès aux services sociaux de base</Text>
          </View>

          <View style={styles.container2}>
           <Text style={styles.label}>Bénéficiez-vous de la couverture assurance maladie universelle ?  :   <Text style={styles.data}>{formState.assuranceMaladie}</Text></Text>

       </View>
       <View style={styles.container2}>
           <Text style={styles.label}>Votre ménage est-il affilié à une mutuelle de santé ?  :   <Text style={styles.data}>{formState.mutuelleSante}</Text></Text>

       </View>
       {pas>0?(<View style={styles.container2}>
           <Text style={styles.label}>En premier recours, où amenez-vous vos enfants de 0 – 5 ans pour des soins en cas de maladies ?  :   <Text style={styles.data}>{formState.premierRecoursEnfants}</Text></Text>

       </View>):(null)}

       <View style={styles.container2}>
           <Text style={styles.label}>En premier recours, où amenez-vous les membres de votre ménage pour des soins en cas de maladies ?  :   <Text style={styles.data}>{formState.premierRecoursMembre}</Text></Text>

       </View>
       
       <View style={styles.container2}>
           <Text style={styles.label}>Arrivez-vous à satisfaire financièrement aux besoins en éducation des membres de votre ménage ?:   <Text style={styles.data}>{formState.satisfactionBesionEducation}</Text></Text>

       </View>

       {formState.satisfactionBesionEducation=="Oui"?(null):( <View style={styles.container2}>
           <Text style={styles.label}>Quelles sont les raisons?:   <Text style={styles.data}>{formState.raisonsEduction}</Text></Text>

       </View>)}
       <View style={styles.container2}>
           <Text style={styles.label}>Arrivez-vous à satisfaire financièrement aux besoins en santé des membres de votre ménage ?:   <Text style={styles.data}>{formState.satisfactionBesionSante}</Text></Text>

       </View>
       {formState.satisfactionBesionSante=="Oui"?(null):( <View style={styles.container2}>
           <Text style={styles.label}>Quelles sont les raisons?:   <Text style={styles.data}>{formState.raisonsSante}</Text></Text>

       </View>)}
          <SummaryFooter
            label="Modifier les services sociaux"
            onEdit={() => openSection("Accès aux services sociaux de base")}
          />

          {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

        

          <View style={styles.container}>
         
            <Text style={styles.tText}>Date et heure de fin d'enregistrement</Text>
          </View>
          <View style={styles.container2}>
              <Text style={styles.label}>Date  :   <Text style={styles.data}>{formState.dateTerminaison}</Text></Text>
              <Text style={styles.label}>Heure  :   <Text style={styles.data}>{formState.heureFin}</Text></Text>


          </View>

          
          <SummaryFooter
            label="Modifier la date de fin"
            onEdit={() => openSection("Date et heure de fin d'enrégistrement")}
          />
          <View style={styles.container}>

         <Text style={styles.tText}>Généralités sur le ménage </Text>

       </View>
       {loading?(<ActivityIndicator  size={80} color='red'/>):(null)}
       <View style={{margin:20}}>
       {formState.taille!==taillePre? (<View>
                <View style={{width:'85%'}}>

                    <Text style={{color:'black',fontFamily:fonts.Bold}}>Taille lors de la  préidentification : <Text style={{color:'#4169e1'}}>{taillePre}</Text></Text>
                    <Text style={{color:'black',fontFamily:fonts.Bold,marginTop:30}}>Taille lors de la collecte : <Text style={{color:'#4169e1'}}>{formState.taille}</Text></Text>

                </View>

                <Text style={{color:'black',marginBottom:10,fontFamily:fonts.Bold,marginTop:20}}>Votre explication sur la différence entre les tailles </Text>
                <TextInput
        style={{height:70,borderWidth:2,borderRadius:10,width:'85%'}}
        placeholder=''
        value={formState.explication}
        editable={false}

        onChangeText={(txt)=>{
          setExplication(txt)
        }}
       
       />
            </View>):(null)}

            {formState.explicationChef?.length>0? (<View>
               

                <Text style={{color:'black',marginBottom:10,fontFamily:fonts.Bold,marginTop:20,textAlign:'center',width:'85%'}}>Votre explication sur le changement des informations du chef de ménage  </Text>
                <TextInput
        style={{height:70,borderWidth:2,borderRadius:10,width:'85%'}}
        placeholder=''
        value={formState.explicationChef}
        editable={false}

        onChangeText={(txt)=>{
          setExplicationChef(txt)
        }}
       
       />
            </View>):(null)}

        <Text style={{color:'black',marginBottom:10,fontFamily:fonts.Bold,marginTop:20}}>Observation d'ordre générale</Text>
       <TextInput
        style={{height:70,borderWidth:2,width:'85%',borderRadius:10}}
        placeholder=''
        value={formState.observation}
        editable={false}
        onChangeText={(txt)=>{
          setObservation(txt)
        }}
       
       />
       </View>
     


          <SummaryFooter
            label="Modifier les généralités"
            onEdit={() => openSection("Généralités sur le ménage")}
          />

          {__DEV__ && auth?.menageCourant?.source === HOUSEHOLD_SOURCES.LOCAL ? (
            <View style={styles.systematicInspectionContainer}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => inspectSystematicPayload()}
                style={styles.systematicInspectionButton}>
                <AntDesign name="filetext1" size={18} color="#ffffff" />
                <Text style={styles.systematicInspectionText}>
                  Voir payload systématique
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <Modal
            animationType="slide"
            transparent
            visible={Boolean(systematicPayloadPreview)}
            onRequestClose={() => setSystematicPayloadPreview('')}>
            <View style={styles.payloadModalBackdrop}>
              <View style={styles.payloadModalCard}>
                <Text style={styles.payloadModalTitle}>Contrat mobile systématique V1</Text>
                <Text style={styles.payloadModalHint}>
                  Aperçu complet des données Realm : toutes les propriétés du contrat sont affichées et les valeurs indisponibles restent à null.
                </Text>
                {systematicPayloadPreviewErrors.length > 0 ? (
                  <View style={styles.payloadErrorsBox}>
                    <Text style={styles.payloadErrorsTitle}>
                      Anomalies des données collectées ({systematicPayloadPreviewErrors.length})
                    </Text>
                    {systematicPayloadPreviewErrors.map((message, index) => (
                      <Text key={`${index}-${message}`} style={styles.payloadErrorText}>
                        • {message}
                      </Text>
                    ))}
                  </View>
                ) : null}
                <ScrollView style={styles.payloadJsonContainer}>
                  <Text selectable style={styles.payloadJsonText}>
                    {systematicPayloadPreview}
                  </Text>
                </ScrollView>
                <View style={styles.payloadModalActions}>
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="Copier le contrat JSON"
                    style={styles.payloadCopyButton}
                    onPress={() => {
                      Clipboard.setString(systematicPayloadPreview);
                      Alert.alert('Contrat copié', 'Le JSON complet a été copié.');
                    }}>
                    <AntDesign name="copy1" size={17} color="#ffffff" />
                    <Text style={styles.payloadActionText}>Copier</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="Fermer l'aperçu du contrat"
                    style={styles.payloadCloseButton}
                    onPress={() => setSystematicPayloadPreview('')}>
                    <Text style={styles.payloadCloseText}>Fermer</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
             
          <View style={{justifyContent:'center',alignItems:'center',flexDirection:'row'}}>
    
          <TouchableOpacity 

          onPress={finishCollection}
style={{backgroundColor:'#4169e1',
borderRadius:5,
width:'50%',height:50,
marginBottom:20,
borderWidth:2,
borderColor:'black'

}} >

  <Text style={styles.tText2}>Terminer</Text>

</TouchableOpacity>

<TouchableOpacity 

onPress={ async ()=>{



/* ==============Test à enlever après======


let realm = new Realm({path: 'rsucollecte.realm'})
let meqv:any=[]
meqv= realm.objects("menage_valide").filtered(`code=='${auth?.menageCourant.code}'`)

if(meqv.length==0){
    realm.write(()=>{
        realm.create('menage_valide', {
            code:auth?.menageCourant.code
    
         
        })
        ; 
      })
  
   
  
      realm.close()
      saveLocaliteValide(auth?.localiteCourante.codeLocalite)

}

*/



  //  const secretKey = '2885351CoLlecteRsU12@2@23';
  
    //const path = RNFS.DownloadDirectoryPath + '/'+auth?.menageCourant.code+'.json';

    
      //console.log("Json crypté <========================>",encryptedJsonString)
      
      //const decryptedJsonString = CryptoJS.AES.decrypt(encryptedJsonString, secretKey).toString(CryptoJS.enc.Utf8);
      //const decryptedJsonObject = JSON.parse(decryptedJsonString);
      //console.log("Json decrypté <========================>",decryptedJsonObject)
if(Number(formState.taille)==0){
    Alert.alert("Echec!","Veuillez ajouter au moins un membre dans le ménage")
}


else if(pas>0 && formState.premierRecoursEnfants=="Pas d'enfants de 0-5 ans"){
    Alert.alert("Echec!","Le ménage possède des enfants de 0-5 ans, veuillez rectifier la question S7Q5")

}
/*else if(profil=="controleur"){
  Alert.alert("Echec!","Vous etes connectés en tant que controleur,seul l'enqueteur peut envoyer les données")

}*/
else{

  console.log("<=====================Envoie en cours ======================>")
        
setLoading(true)
setBtn(true)
let token =auth?.account?.token

let tk=""
  const secrets = await getSecrets();

const response = await  AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'api/authenticate', JSON.stringify(
    {
      "password": secrets.password,
      "rememberMe": true,
      "username": secrets.username
    })).catch((error)=>{
    console.log("error===>",error)
    if(error.response){
        setLoading(false)
        setBtn(false)

      const splitError = error.response.data.detail.split("#");
      if (splitError[0] === "SIG") {
          Alert.alert("Problème de connexion", splitError[1]);
      } else {
          Alert.alert("Echec", "Echec de connexion au serveur");
      }
    }
    else{
        setLoading(false)
        setBtn(false)


      Alert.alert('Erreur inattendue','Reessayez plus tard')

    }

});


if(response){
    tk=response.data.id_token
  

AXIOS_INSTANCE.defaults.headers.common.Authorization = "Bearer "+tk;
const jsonString = JSON.stringify(dataMenage);
//console.log("Data send ggggg ",jsonString)

let x=JSON.parse(jsonString)

x.codeLocalite=auth?.localiteCourante.codeLocalite
x.tailleMenagePi=taillePre
x.password=password
x.username=username

 console.log("Data send ",x)
 const response2:any =  await AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'services/ciblagegeo/api/data-menage-urbain',
 JSON.stringify(x)).catch((error:any)=>{
  console.log(error)
     setLoading(false)
     setBtn(false)
     if(error.response){
      const splitError = error.response.data.detail.split("#");
      if (splitError[0] === "SIG") {
          Alert.alert("Problème de connexion", splitError[1]);
      } else {
          Alert.alert("Echec", error.response.data.detail);
      }
      }
      else{
        setLoading(false)
        setBtn(false)
        Alert.alert('Erreur inattendue','Reessayez plus tard')

      }   // Alert.alert("Echec !","Echec de connexion au serveur")
});


console.log("response2")
if(response2){
    setLoading(false)
    setBtn(false)
  
    if(response2.status==200){
        if(response2.data.codeReponse==200){
             const key = await getRealmKey2();
            let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
            let meqv:any=[]
            meqv= realm.objects("menage_valide").filtered(`code=='${auth?.menageCourant.code}'`)
     
            if(meqv.length==0){
                realm.write(()=>{
                    realm.create('menage_valide', {
                        code:auth?.menageCourant.code
                
                     
                    })
                    ; 
                  })
              
               
              
                  realm.close()
            }
        
          
    
    
              
              
             /* const jsonString = JSON.stringify(dataMenage);
              console.log("Json Final====> ",jsonString)
              let x=JSON.parse(jsonString)
              x.explication=explication
              x.observation=observation
              x.codeLocalite=auth?.localiteCourante.codeLocalite
    
              let x2=JSON.stringify(x)
        
              const secretKey = '2885351CoLlecteRsU12@2@23';
              const encryptedJsonString = CryptoJS.AES.encrypt(x2, secretKey).toString();
            
              const path = RNFS.DownloadDirectoryPath + '/'+auth?.menageCourant.code+'RSU.json';
        
              RNFS.writeFile(path,encryptedJsonString, 'utf8')
              .then(() => console.log('Fichier JSON stocké avec succès !'))
              .catch(error => console.log('Erreur lors de l\'écriture du fichier JSON : ', error));
           */
              saveLocaliteValide(auth?.localiteCourante.codeLocalite)
    
          
              Alert.alert("Félicitations "+prenomEnq,"Données envoyées au serveur !!")
              navigation.navigate('Accueil')

        }else if(response2.data.codeReponse==500){
            let tab:any[]=[]
            let errorTab=response2.data.sectionErreurControles
            for (let index = 0; index < errorTab.length; index++) {

                let dataj:any={
                    "nomSection":errorTab[index].nomSection,
                    "variable":errorTab[index].erreurControles[0].variable,
                    "message":errorTab[index].erreurControles[0].messageErreur
        
                   }
                 
                  tab.push(dataj)
              // Alert.alert(errorTab[index].nomSection,errorTab[index].erreurControles[0].variable+" : "+errorTab[index].erreurControles[0].messageErreur)
                
            }

            Alert.alert("Echec d'envoi","Echec d'envoi des données au serveur")

            auth?.listeErreurEdit(tab)
            navigation.navigate("Listing des erreurs")

        }
      
      
    }
    else{

        setLoading(false)
        Alert.alert(response2.data)
    }


}

}



    

}



 
}}
style={((formState.taille!==taillePre && formState.explication?.length<6)||btn)?{ 
backgroundColor:'red',
borderRadius:5,
width:'50%',height:50,
marginBottom:20,
borderWidth:2,
borderColor:'black'

}:{backgroundColor:'green',
borderRadius:5,
width:'50%',height:50,
marginBottom:20,
borderWidth:2,
borderColor:'black'}} 

disabled={((formState.taille!==taillePre ) && formState.explication?.length<6)||btn}>

<Text style={styles.tText2}>Envoyer</Text>

</TouchableOpacity>
          </View>

            </View>)}

          
          
            
        </ScrollView>
      
          
      
    );
};

// define your styles
const styles = StyleSheet.create({

    screen: {
        flex: 1,
        backgroundColor: '#f2f5fb',
    },
    screenContent: {
        paddingBottom: 28,
    },

    container: {
        justifyContent: 'center',
        backgroundColor: '#1744a5',
        paddingVertical: 16,
        paddingHorizontal: 18,
        marginTop: 16,
        marginHorizontal: 12,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    tText: {
        color: 'white',
        textAlign: 'left',
        fontFamily: fonts.SemiBold,
        fontSize: 18,
    },
    tText2: {
        color: 'white',
        textAlign: 'center',
        fontFamily: fonts.SemiBold,
        fontSize: 18,
        paddingTop: 10,
    },

    container2: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 18,
        paddingVertical: 4,
        marginHorizontal: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#dce3f0',
    },
    container2_1: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 18,
        paddingVertical: 4,
        marginHorizontal: 12,
    },

    label: {
        color: '#64748b',
        fontFamily: fonts.SemiBold,
        fontSize: 15,
        paddingVertical: 10,
        lineHeight: 22,
    },
    label2: {
        color: '#64748b',
        fontFamily: fonts.SemiBold,
        fontSize: 15,
        paddingVertical: 10,
        paddingHorizontal: 18,
        lineHeight: 22,
    },

    data: {
        color: '#2457c5',
        fontFamily: fonts.SemiBold,
        fontSize: 16,
    },
    summaryFooter: {
        backgroundColor: '#ffffff',
        marginHorizontal: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        alignItems: 'center',
        shadowColor: '#0f172a',
        shadowOffset: {width: 0, height: 3},
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
    },
    summaryAction: {
        minHeight: 40,
        paddingHorizontal: 14,
        borderRadius: 22,
        backgroundColor: '#edf3ff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
        marginTop: 4,
    },
    summaryActionPrimary: {
        backgroundColor: '#2457c5',
    },
    summaryActionText: {
        color: '#2457c5',
        fontFamily: fonts.SemiBold,
        fontSize: 14,
    },
    summaryActionTextPrimary: {
        color: '#ffffff',
    },
    systematicInspectionContainer: {
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 14,
    },
    systematicInspectionButton: {
        minHeight: 46,
        paddingHorizontal: 18,
        borderRadius: 24,
        backgroundColor: '#6d28d9',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    systematicInspectionText: {
        color: '#ffffff',
        fontFamily: fonts.SemiBold,
        fontSize: 15,
        marginLeft: 8,
    },
    payloadModalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(15,23,42,0.65)',
        justifyContent: 'center',
        padding: 16,
    },
    payloadModalCard: {
        maxHeight: '88%',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
    },
    payloadModalTitle: {
        color: '#0f172a',
        fontFamily: fonts.Bold,
        fontSize: 18,
    },
    payloadModalHint: {
        color: '#64748b',
        fontFamily: fonts.Regular,
        fontSize: 13,
        marginTop: 4,
        marginBottom: 12,
    },
    payloadJsonContainer: {
        backgroundColor: '#0f172a',
        borderRadius: 10,
        padding: 12,
    },
    payloadErrorsBox: {
        maxHeight: 130,
        backgroundColor: '#fff7ed',
        borderColor: '#fdba74',
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
    },
    payloadErrorsTitle: {
        color: '#9a3412',
        fontFamily: fonts.SemiBold,
        fontSize: 13,
        marginBottom: 4,
    },
    payloadErrorText: {
        color: '#9a3412',
        fontFamily: fonts.Regular,
        fontSize: 12,
        lineHeight: 17,
    },
    payloadJsonText: {
        color: '#e2e8f0',
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 18,
    },
    payloadModalActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 14,
    },
    payloadCopyButton: {
        minHeight: 44,
        borderRadius: 22,
        paddingHorizontal: 16,
        backgroundColor: '#2457c5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    payloadActionText: {
        color: '#ffffff',
        fontFamily: fonts.SemiBold,
        fontSize: 14,
        marginLeft: 7,
    },
    payloadCloseButton: {
        minHeight: 44,
        borderRadius: 22,
        paddingHorizontal: 16,
        marginLeft: 8,
        backgroundColor: '#edf3ff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    payloadCloseText: {
        color: '#2457c5',
        fontFamily: fonts.SemiBold,
        fontSize: 14,
    },

    head: {
        color: 'black',
    },
    text: {},
    row: {},

});

//make this component available to the app
export default Resume;
