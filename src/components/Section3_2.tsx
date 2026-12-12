//import liraries
import React, { Component, useEffect, useState } from 'react';
//import { ScrollView } from 'react-native-virtualized-view'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView,TextInput,Button, Alert, ActivityIndicator, SafeAreaView } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Picker } from '@react-native-picker/picker';
import { SelectList } from 'react-native-dropdown-select-list';
import Camera from './Camera';
import useAuth from '../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SelectionMultiple from './MulitiSelect';
import { fonts } from '../fonts';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
import SectionIntro from './ui/SectionIntro';
import SectionTree from './Photo';
import  Realm from "realm";
import MultiSelect from 'react-native-multiple-select';
import Dialog from "react-native-dialog";
import CheckOption from './ui/CheckOption';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WebCam from './WebCam';

  import { LogBox } from 'react-native';
import { getRealmKey2 } from '../utilities/utilities';
import {hasHeadSpouseSexConflict} from '../utilities/householdMembers';
import { useInactivity } from '../../Session';

const items = [

{ key: '1#CNIB', value: 'CNIB' },
{ key: '2#Passeport', value: 'Passeport' },
{ key: '3#Carte consulaire', value: 'Carte consulaire' },
{ key: '4#Carte de refugié', value: 'Carte de refugié' },
{ key: '5#Carte militaire', value: 'Carte militaire' },
{ key: '7#Justificatif Identifiant de base (wuri)', value: 'Justificatif Identifiant de base (wuri)' },

{ key: '6#Aucun', value: 'Aucun' }
 

];
const dataBrancheActivite=[
  { key: '1#Agriculture, sylviculture et pêche', value: 'Agriculture, sylviculture et pêche' },
  { key: '2#Activités extractives', value: 'Activités extractives' },
  { key: '3#Activités de fabrication', value: 'Activités de fabrication' },
  { key: '4#Production et distribution d’électricité, de gaz, de vapeur et climatisation', value: 'Production et distribution d’électricité, de gaz, de vapeur et climatisation' },
  { key: '5#Distribution d’eau ; réseau d’assainissement ; gestion des déchets et activités de remise en état', value: 'Distribution d’eau ; réseau d’assainissement ; gestion des déchets et activités de remise en état' },
  { key: '6#Construction', value: 'Construction' },
  { key: '7#Commerce de gros et de détail, réparations de véhicules automobiles et de motocycles', value: 'Commerce de gros et de détail, réparations de véhicules automobiles et de motocycles' },
  { key: '8#Transport et entreposage', value: 'Transport et entreposage' },
  { key: '9#Activités d’hébergement et de restauration', value: 'Activités d’hébergement et de restauration' },
  { key: '10#Information et communication', value: 'Information et communication' },
  { key: '11#Activités financières et d’assurances', value: 'Activités financières et d’assurances' },
  { key: '12#Activités immobilières', value: 'Activités immobilières' },
  { key: '13#Activités professionnelles, scientifiques et techniques', value: 'Activités professionnelles, scientifiques et techniques' },
  { key: '14#Activités de services administratifs et d’appui', value: 'Activités de services administratifs et d’appui' },
  { key: '15#Administration publique et défense ; sécurité sociale obligatoire', value: 'Administration publique et défense ; sécurité sociale obligatoire' },
  { key: '16#Éducation', value: 'Éducation' },
  { key: '17#Santé et et activités d’action sociale', value: 'Santé et et activités d’action sociale' },
  { key: '18#Arts, spectacles et loisirs', value: 'Arts, spectacles et loisirs' },
  { key: '19#Autres activités de services', value: 'Autres activités de services' },
  { key: '20#Activités des ménages privés employant du personnel domestique ; activités non différenciées de production de biens et de services des ménages privés pour usage propre', value: 'Activités des ménages privés employant du personnel domestique ; activités non différenciées de production de biens et de services des ménages privés pour usage propre' },
  { key: '21#Activités des organisations et organismes extra-territoriaux', value: 'Activités des organisations et organismes extra-territoriaux' },

  
]


const dataTravailSalarie=[
  { key: '1#Cadre supérieur', value: 'Cadre supérieur' },
  { key: '2#Cadre moyen', value: 'Cadre moyen' },
  { key: '3#Ouvrier/employé qualifié', value: 'Ouvrier/employé qualifié' },
  { key: '4#Ouvrier/employé non qualifié', value: 'Ouvrier/employé non qualifié' },
  { key: '5#Manoeuvre,aide-ménagère', value: 'Manoeuvre,aide-ménagère' },
  { key: '6#Stagiaire ou apprenti rémunéré', value: 'Stagiaire ou apprenti rémunéré' },
 

]

const dataChronique=[
  { key: '1#Maladies cardiovasculaires', value: 'Maladies cardiovasculaires' },
  { key: '2#Cancers', value: 'Cancers' },
  { key: '3#Maladies endocriniennes', value: 'Maladies endocriniennes' },
  { key: '4#Maladies respiratoires et ORL', value: 'Maladies respiratoires et ORL' },
  { key: '5#Maladies digestives', value: 'Maladies digestives' },
  { key: '6#Maladies rhumatologiques', value: 'Maladies rhumatologiques' },
  { key: '7#Maladies neurologiques et musculaires', value: 'Maladies neurologiques et musculaires' },
  { key: '8#Maladies gynécologiques, urinaires ou rénales', value: 'Maladies gynécologiques, urinaires ou rénales' },
  { key: '9#Maladies de la peau', value: 'Maladies de la peau' },
  { key: '10#Maladies des yeux', value: 'Maladies des yeux' },
  { key: '11#Maladies hématologiques', value: 'Maladies hématologiques' },
  { key: '12#Autre', value: 'Autre' },
 

]
const dataTravailNonSalarie=[
  { key: '7#Patron/Employeur', value: 'Patron/Employeur' },
  { key: '8#Travailleur pour compte propre', value: 'Travailleur pour compte propre' },
  { key: '9#Stagiaire ou apprenti non remunéré', value: 'Stagiaire ou apprenti non remunéré' },
  { key: '10#Travail familial contribuant à une entreprise familiale', value: 'Travail familial contribuant à une entreprise familiale' },
  
]
const dataTravailPas=[

  { key: '11#Retraité/Elève/Etudiant/trop jeune/trop vieux', value: 'Retraité/Elève/Etudiant/trop jeune/trop vieux' },
  { key: '12#Sans profession/Chômeurs', value: 'Sans profession/Chômeurs' },
  { key: '13#Autres : dons, aides, mendicités, transfert d’argent.', value: 'Autres : dons, aides, mendicités, transfert d’argent.' }
 
]



const dataHautNiveau=[
  { key: '00#Aucune', value: 'Aucune' },
  { key: '01#Préscolaire(École maternelle)', value: 'Préscolaire(École maternelle)' },
  { key: '11#CP1', value: 'CP1' },
  { key: '12#CP2', value: 'CP2' },
  { key: '13#CE1', value: 'CE1' },
  { key: '14#CE2', value: 'CE2' },
  { key: '15#CM1', value: 'CM1' },
  { key: '16#CM2', value: 'CM2' },
  { key: '21#6ème', value: '6ème' },
  { key: '22#5ème', value: '5ème' },
  { key: '23#4ème', value: '4ème' },
  { key: '24#3ème', value: '3ème' },
  { key: '25#2nde', value: '2nde' },
  { key: '26#1ère', value: '1ère' },
  { key: '27#Tle', value: 'Tle' },
  { key: '31#Supérieur', value: 'Supérieur' },
  { key: '41#Professionnel avant CEP', value: 'Professionnel avant CEP' },
  { key: '42#Professionnel après CEP', value: 'Professionnel après CEP' },
  { key: '43#Professionnel Secondaire après BEPC', value: 'Professionnel Secondaire après BEPC' }
  
]

const dataEcole=[
  { key: '1#Oui', value: 'Oui' },
  { key: '2#Non', value: 'Non' },
 
  
]
const dataTopCategorie=[
  { key: 'A#Salariés', value: 'Salariés' },
  { key: 'B#Non-salariés', value: 'Non-salariés' },
 
  
]
const dataAllSousCategorie=[
  { key: '1#Cadre supérieur', value: 'Cadre supérieur' },
  { key: '2#Cadre moyen', value: 'Cadre moyen' },
  { key: '3#Ouvrier/employé qualifié', value: 'Ouvrier/employé qualifié' },
  { key: '4#Ouvrier/employé non qualifié', value: 'Ouvrier/employé non qualifié' },
  { key: '5#Manoeuvre,aide-ménagère', value: 'Manoeuvre,aide-ménagère' },
  { key: '6#Stagiaire ou apprenti rémunéré', value: 'Stagiaire ou apprenti rémunéré' },

  { key: '7#Patron/Employeur', value: 'Patron/Employeur' },
  { key: '8#Travailleur pour compte propre', value: 'Travailleur pour compte propre' },
  { key: '9#Stagiaire ou apprenti non remunéré', value: 'Stagiaire ou apprenti non remunéré' },
  { key: '10#Travail familial contribuant à une entreprise familiale', value: 'Travail familial contribuant à une entreprise familiale' },
  
]


const dataTravail=[
  { key: '1#Oui-salarié', value: 'Oui-salarié' },
  { key: '2#Oui-non salarié', value: 'Oui-non salarié' },
  { key: '3#Non', value: 'Non' },
 
  
]
const dataLire=[
  { key: '1#Oui', value: 'Oui' },
  { key: '2#Non', value: 'Non' },
 
  
]
const dataTerrain=[
  { key: '1#Oui', value: 'Oui' },
  { key: '2#Non', value: 'Non' },
 
  
]
const dataMere=[
  { key: '1#Vivante dans le ménage', value: 'Vivante dans le ménage' },
  { key: '2#Vivante hors du ménage', value: 'Vivante hors du ménage' },
  { key: '3#Décedée', value: 'Décedée' },
  { key: '4#Ne sait pas', value: 'Ne sait pas' }
  
  
]
const dataPere=[
  { key: '1#Vivant dans le ménage', value: 'Vivant dans le ménage' },
  { key: '2#Vivant hors du ménage', value: 'Vivant hors du ménage' },
  { key: '3#Décedé', value: 'Décedé' },
  { key: '4#Ne sait pas', value: 'Ne sait pas' }
  
  
]

const dataStatut=[
  { key: '1#Résident', value: 'Résident' },
  { key: '2#PDI', value: 'PDI' },
  { key: '3#Réfugié', value: 'Réfugié' }
  
  
]
const dataRepondant=[
  { key: '1#Oui', value: 'Oui' },
  { key: '2#Non', value: 'Non' }
  
  
]
const dataParente=[
 // { key: '1#Chef de ménage', value: 'Chef de ménage' },
  { key: '2#Conjoint(e)', value: 'Conjoint(e)' },
  { key: '3#Fils/Fille', value: 'Fils/Fille' },
  { key: '4#Petit fils/Petite fille', value: 'Petit fils/Petite fille' },
  { key: '5#Père/mère', value: 'Père/mère' },
  { key: '6#Frère/soeur', value: 'Frère/soeur' },
  { key: '7#Autre parent', value: 'Autre parent' },
  { key: '8#Aide ménagère/personnel de maison', value: 'Domestique/personnel de maison' },
  { key: '9#Sans lien de parenté', value: 'Sans lien de parenté' }
  
]

const dataTravailPropreCompte=[
  { key: '1#Culture de céreale', value: 'Culture de céreale' },
  { key: '2#Culture de tubercule et légumineuse', value: 'Culture de tubercule et légumineuse' },
  { key: '3#Culture de fruit', value: 'Culture de fruit' },
  { key: '4#Culture de coton', value: 'Culture de coton' },
  { key: '5#Maraicheculture', value: 'Maraicheculture' },
  { key: '6#Elévage', value: 'Elévage' },
  { key: '7#Pisciculture', value: 'Pisciculture' },
  { key: '8#Chasse', value: 'Chasse' },
  { key: '9#Pêche', value: 'Pêche' },
  { key: '10#Vannerie', value: 'Vannerie' },
  { key: '11#Poterie', value: 'Poterie' },
  { key: '12#Tissage', value: 'Tissage' },
  { key: '13#Teinture', value: 'Teinture' },
  { key: '14#Peinture', value: 'Peinture' },
  { key: '15#Électrotechnique', value: 'Électrotechnique' },
  { key: '16#Coiffure', value: 'Coiffure' },
  { key: '17#Mécanique/Réparation', value: 'Mécanique/Réparation' },
  { key: '18#Commerce de détail', value: 'Commerce de détail' },
  { key: '19#Soudure', value: 'Soudure' },
  { key: '20#Couture', value: 'Couture' },
  { key: '21#Menuiserie', value: 'Menuiserie' },
  { key: '22#Plomberie', value: 'Plomberie' },
  { key: '23#Maçonnerie', value: 'Maçonnerie' },
  { key: '24#Électricité', value: 'Électricité' },
  { key: '25#Autre', value: 'Autre' },

  
]

const dataMatrimonial=[
  { key: '1#Marié(e) monogame', value: 'Marié(e) monogame' },
  { key: '2#Marié(e) polygame', value: 'Marié(e) polygame' },
  { key: '3#Union libre', value: 'Union libre' },
  { key: '4#Célibataire (jamais marié(e))', value: 'Célibataire (jamais marié(e))' },
  { key: '5#Divorcé(e)/séparé(e)', value: 'Divorcé(e)/séparé(e)' },
  { key: '6#Veuf(veuve)', value: 'Veuf(veuve)' }
  
]

const dataIdentite=[
  { key: '1#CNIB', value: 'CNIB' },
  { key: '2#Passeport', value: 'Passeport' },
  { key: '3#Carte consulaire', value: 'Carte consulaire' },
  { key: '4#Carte de refugié', value: 'Carte de refugié' },
  { key: '5#Carte militaire', value: 'Carte militaire' },
  { key: '6#Aucun', value: 'Aucun' },
  { key: '7#Justificatif Identifiant de base (wuri)', value: 'Justificatif Identifiant de base (wuri)' },
   
  
]



const DATA = [
  
  

  { value: 'Moteur(manchot, lépreux, etc.)',
   key: '2#Moteur(manchot, lépreux, etc.)' },

  { value: 'Visuel', key: '3#Visuel' },

  { value: 'Auditif', key: '4#Auditif' },

  { value: 'Mental', key: '5#Mental' },

  { value: 'Albinos', key: '6#Albinos' },

  { value: 'Nanisme', key: '7#Nanisme' },
  { value: 'Begaiement', key: '8#Begaiement' }

  

 
];
Icon.loadFont();
const Section3_2 = ({navigation},{camera}:any) => {
      const resetTimer = useInactivity();

  const auth = useAuth();
  let section3_2:any=[]
  let section3_1:any=[]
  let section3_2Copy:any=[]
  let section3_1Copy:any=[]
  let membres:any=[]

  let membres2:any=[]

  const conflictsWithStoredHeadSex = async (): Promise<boolean> => {
    const keys:any = await getRealmKey2();
    const realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(keys)});
    try {
      const householdId = String(auth?.menageCourant?.code ?? '');
      const currentOrder = String(auth?.numeroOdreCourant ?? '');
      const head:any = realm.objects('section3_1')
        .filtered('numeroMenage == $0 AND numeroOrdre == $1', householdId, '1')[0];
      const current:any = realm.objects('section3_1')
        .filtered('numeroMenage == $0 AND numeroOrdre == $1', householdId, currentOrder)[0];
      return hasHeadSpouseSexConflict(head?.sexe, current?.sexe);
    } finally {
      realm.close();
    }
  };

  const handleDateChange = (newDate) => {
    setDateDoc(newDate);
  };
  
  const verifiDate=(datet)=>{
    if(datet=="0000"){
     setYear('')
   }
   else if(Number(datet)<1900){
    customAlert("Erreur liée à la date","La date ne doit pas ètre anterieure à 1900")

    setYear('1900')
  }
  }
 
   const verifMois=(mois)=>{
     if(mois!="99" && Number(mois)>12){
 
       customAlert("Erreur liée à la date","Le mois n'est pas correct !")
      setMonth('')
 
 
     }
     else if(mois=="99"){
       setMonth("99")
     }
 
     else if(mois=="00"){
       setMonth('')
     }
   }
 
   const verifJour=(mois)=>{
     if(mois!="99" && Number(mois)>31){
 
       customAlert("Erreur liée à la date","Le jour n'est pas correct !")
      setDay('')
 
 
     }
     else if(mois=="99"){
       setDay("99")
     }
     else if(mois=="00"){
       setDay('')
     }
   }
 

   const getStatutCm=async ()=>{
    let act:any=  await AsyncStorage.getItem('STATUTcm')
    console.log("Act===> ",act)
    setStatutCm(act)
  }

  const getActNaissance=async ()=>{
    let act:any=  await AsyncStorage.getItem('actNaissance')


    setAct(act)
    console.log("Act=====>",act)
  }

   const getWuri = async () => {
    let ag: any = await AsyncStorage.getItem('wuri')
    let numeroWuriStored: any = await AsyncStorage.getItem('wurijustificatif');
    setNumeroJustificatifWuri(numeroWuriStored);
    if (!ag || ag == "") {
      setNumeroWuri("")

    } else {
      setNumeroWuri(ag)

    }
  }



  const getPermis=async ()=>{
    let act:any=  await AsyncStorage.getItem('permis')
    setPermis(act)
  }

  const loadMembers=async ()=>{
    //console.log('reload')
    const keys :any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(keys)})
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
          if(Number(section3_1Copy[i].age)>=18 || Number(section3_1Copy[i].numeroOrdre)==1){
            membres.push({key:section3_1Copy[i].numeroOrdre,value:section3_1Copy[i].numeroOrdre+" "+section3_1Copy[i].nom+" "+section3_1Copy[i].prenom})


          }
         if(section3_1Copy[i].sexe=="2#Feminin"  && Number(section3_1Copy[i].age)>=12){
          membres2.push({key:section3_1Copy[i].numeroOrdre,value:section3_1Copy[i].numeroOrdre+" "+section3_1Copy[i].nom+" "+section3_1Copy[i].prenom})

         }
        }  
  }
  
}

//console.log("testeeeeee :::: ",section3_2[0])
let r=membres.filter(function(el:any){
  return el.key!=auth?.numeroOdreCourant
})
//console.log("Les membres =========> ",r)
//console.log("Les membres feminins age>=12 =========> ",membres2)
    setMembre(r);
    setMembre2(membres2);
  
  
    //console.log("Les membres deja dans la base : ",membres)
    realm.close()
  }

  const bisextile=(Year:any)=>{
   
    return (((Year & 3) == 0) && ((Year % 100 != 0) || (Year % 400 == 0)));
   
}
const calculAge=async (annee:any,mois:any,jour:any)=>{
 

     const dateNaissance:any = new Date(annee+'-'+mois+'-'+jour);
     const dateActuelle:any = new Date();
     const ageMs = dateActuelle - dateNaissance;

     const ageAnnees:any = ageMs / (1000 * 60 * 60 * 24 * 365.25);
    
     if(ageAnnees<0 && mois!=='99' && jour!=='99' ){
       customAlert("Erreur liée à la date","Date suppérieure à la date du jour, veuillez corriger")
       setYear("")
     }

     let dateN:any=await AsyncStorage.getItem('dateNaissance')
     
     let d:any=new Date(dateN)
    // console.log("Date naissance ",d)
     let dateEta:any= new Date(annee+'-'+mois+'-'+jour)
     var dif= dateEta - d;
     var dif2=dif/(1000 * 60 * 60 * 24 * 365.25)
    // console.log("dif  ",dif2)
  
     if(dif2<0 && mois!=='99' && jour!=='99'){
      customAlert("Erreur liée à la date","La date d'etablissement est inférieure à la date de naissance !")
      setYear("")
     }
     if(dif2<15 && mois!=='99' && jour!=='99' && typeDoc=="1#CNIB"){
      customAlert("Erreur liée à la date","L'ecart entre la date d'etablissement et la date de naissance ne vaut pas 15 ans !")
      setYear("")
     }
     else if (mois=='99' || jour=='99'){
          let anneeNaiss=dateN.split("-")[2]
          if(Number(annee)<Number(anneeNaiss)){
            customAlert("Erreur liée à la date","La date d'établissement est inférieure à la date de naissance !")
            setYear("")
          }

     }
    


 }

  const valideDate=async (jour:any,mois:any,annee:any)=>{
    let verif=true
    /*let birthday= new Date(annee+'-'+mois+'-'+jour)
    var ageDifMs = Date.now() - birthday.getTime();
   if(ageDifMs<0){
    customAlert("La date d'etablissement est suppérieure à la date du jour !")
    verif= false

   }
   let dateN:any=await AsyncStorage.getItem('dateNaissance')
   let d=new Date(dateN)
   let dateEta= new Date(annee+'-'+mois+'-'+jour)
   var dif= dateEta.getTime() - d.getTime();

   if(dif<0){
    customAlert("La date d'etablissement est inférieur à la date de naissance !")
    verif= false
   }*/

    if(mois!="99" && Number(mois)>12){

      customAlert("Erreur liée à la date","Le mois n'est pas correct !")
      verif= false


    }
    if(mois=="04"||mois=="06"||mois=="09"||mois=="11"){
      if(jour!="99" && Number(jour)>30){
        customAlert("Erreur liée à la date","Incoherence entre le jour et le mois")
       verif= false
      }
      else{
        verif= true
      }
    }

    if(mois!="04"&& mois!="06" && mois!="09" && mois!="11" && mois!="02"){
      if(jour!="99" && Number(jour)>31){
        customAlert("Erreur liée à la date","Incoherence entre le jour et le mois")
       verif= false
      }
      else{
        verif= true
      }
    }
     if(mois=="02" && jour!="99"){
       if(bisextile(Number(annee)) && Number(jour)>29){
         customAlert("Erreur liée à la date","Jour incorrect ,il s'agit d'une année bisextile !")
         verif= false
       }
       else if(!bisextile(Number(annee)) && Number(jour)>28){
        customAlert("Erreur liée à la date","Jour incorrect !")
        verif= false
      }

      

    }
    return verif
    //var timestamp = Date.parse(date);
    //return !isNaN(timestamp);
    /*let dateParts = date.split("-");
    let year = dateParts[2];
    let month = dateParts[1];
    let day = dateParts[0];

    let dateN:any = new Date(year, month-1, day);

    if(dateN instanceof Date && !isNaN(dateN)){
      customAlert("Date is valid");
    } else {
      customAlert("Date is not valid");
    }*/

  }
  const [selectedItems,setSelectedItems]=useState([])

  const [dateDoc, setDateDoc] = useState(new Date());
  const [defaultIdentite,setDefaultIdentite]=useState({key:'',value:''})
  const [defaultTerrain,setDefaultTerrain]=useState({key:'',value:''})
  const [defaultLire,setDefaultLire]=useState({key:'',value:''})
  const [defaultTravail,setDefaultTravail]=useState({key:'',value:''})

  const [defaultTravailPropreCompte,setDefaultTravailPropreCompte]=useState({key:'',value:''})

  const [travail,setTravail]=useState('')
  const [act,setAct]=useState('')
  const [permis,setPermis]=useState('')

  const [statutCm,setStatutCm]=useState('')

  const [brancheActivite,setBrancheActivite]=useState('')
  const [serviceOuProduitEmployeur,setServiceOuProduitEmployeur]=useState('')

  const [autreBrancheActivite,setAutreBrancheActivite]=useState('')


  const [autrePreciser,setAutrePreciser]=useState('')
  const [focusMonth, setFocusMonth] = useState(false);
  const [focusDay, setFocusDay] = useState(false);


  const [chargement, setChargement] = useState(false);
  const [cnib, setCnib] = useState(false);
  const [focusDate, setFocusDate] = useState(false);

  const [day, setDay] = useState('');

  const [autreMaladie, setAutreMaladie] = useState('');

  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [refToucher, setRefToucher] = useState(false);
  const [preToucher, setPreToucher] = useState(false);

  const [confirm, setConfirm] = useState(false);


  const [pays, setPays] = useState('');
  const [territoires,setTerritoires]=useState<any[]>([])
  const [regionProvenance,setRegionProvenance]=useState('')
  const [provinceProvenance,setProvinceProvenance]=useState('')
  const [communeProvenance,setCommuneProvenance]=useState('')
  const [localiteProvenance,setLocaliteProvenance]=useState('')
  const [autreCategorieProfessionnelle,setAutreCategorieProfessionnelle]=useState('')

  const [nomToucher, setNomT] = useState(false);
  const [numeroJustufcatifWuri, setNumeroJustificatifWuri] = useState("")
  const [lieuToucher, setLieuToucher] = useState(false);
  const [lieuDoc, setLieuDoc] = useState('');
  const [defaultTopCategorie,setDefaultTopCategorie]=useState({key:'',value:''})
  const [defaultSousCategorie,setDefaultSousCategorie]=useState({key:'',value:''})

  const [defaultMatrimonial,setDefaultMatrimonial]=useState({key:'',value:''})
  const [defaultParente,setDefaultParente]=useState({key:'',value:''})
  const [defaultRepondant,setDefaultRepondant]=useState({key:'',value:''})
  const [defaultStatut,setDefaultStatut]=useState({key:'',value:''})
  const [defaultPere,setDefaultPere]=useState({key:'',value:''})
  const [defaultMere,setDefaultMere]=useState({key:'',value:''})
  const [defaultEcole,setDefaultEcole]=useState({key:'',value:''})
  const [defaultHautNiveau,setDefaultHautNiveau]=useState({key:'',value:''})
  const [defaultCategorie,setDefaultCategorie]=useState({key:'',value:''})
  const [defaultBrancheActivite,setDefaultBrancheActivite]=useState({key:'',value:''})


  const [defaultTravailPas,setDefaultTravailPas]=useState({key:'',value:''})
  const [defaultTravailSalarie,setDefaultTravailSalarie]=useState({key:'',value:''})
  const [defaultTravailNonSalarie,setDefaultTravailNonSalarie]=useState({key:'',value:''})

  
  const [defaultOrdreMere,setDefaultOrdreMere]=useState({key:'',value:''})
  const [defaultOrdreResponsable,setDefaultOrdreResponsable]=useState({key:'',value:''})



  const [defaultCategorie2,setDefaultCategorie2]=useState({key:'',value:''})

 
  const [mere, setMere] = useState(false);
  const [ref, setRef] = useState(false);
  const [conjoint, setConjoint] = useState(false);


  const [lien, setLien] = useState(true);

  const [aucun, setAucun] = useState(false);

  const [membre, setMembre] = useState([]);
  const [membre2, setMembre2] = useState([]);


  const [photo, setPhoto] = useState(false);
  const [affLire, setAffLire] = useState(false);
  const [sousCategorie, setSousCategorie] = useState('')

  const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const [affAutre, setAffAutre] = useState(false)
  const [handicapPrincipal, setHandicapPrincipal] = useState<string[]>([])

  const [handicap, setHandicap] = useState(false)
  const [age, setAge] = useState('')
  const [etat, setEtat] = useState(false)

  const [prenom, setPrenom] = useState('')


  const [checkedMental, setCheckedMental] = useState('');
  const [checkedAuditif, setCheckedAuditif] = useState('');
  const [checkedAlbinos, setCheckedAlbinos] = useState('');
  const [checkedAutres, setCheckedAutres] = useState('');
  const [checkedVisuel, setCheckedVisuel] = useState('');
  const [checkedMoteur, setCheckedMoteur] = useState('');

  const [mental, setMental] = useState('');
  const [auditif, setAuditif] = useState('');
  const [albinos, setAlbinos] = useState('');
  const [autres, setAutres] = useState('');
  const [visuel, setVisuel] = useState('');
  const [moteur, setMoteur] = useState('');

  const [nanisme, setNanisme] = useState('');

  const [begaignement, setBegaignement] = useState('');


  const [isSelectedMental, setIsSelectedMental] = useState(false);
  const [isSelectedAuditif, setIsSelectedAuditif] = useState(false);
  const [isSelectedAlbinos, setIsSelectedAlbinos] = useState(false);
  const [isSelectedAutres, setIsSelectedAutres] = useState(false);
  const [isSelectedVisuel, setIsSelectedVisuel] = useState(false);
  const [isSelectedMoteur, setIsSelectedMoteur] = useState(false);


  const [isSelectedNanisme, setIsSelectedNamisme] = useState(false);

  const [isSelectedBegaignement, setIsSelectedBegaignement] = useState(false);

  

  const [checkedH, setCheckedH] = useState('');

  const [checkedChronique, setCheckedChronique] = useState('');
  const [maladieChronique, setMaladieChronique] = useState('');

  const [save,setSave]=useState(false)
  const [typeDoc, setTypeDoc] = useState('');
  const [typeDocPre, setTypeDocPre] = useState('');
  const [terrain, setTerrain] = useState('');
  const [lire, setLire] = useState('');


  const [referenceDoc, setReferenceDoc] = useState('');
  const [etatMatrimonial, setEtatMatrimonial] = useState('');
  const [lienParenteAvecChefMenage, setLienParenteAvecChefMenage] = useState('');
  const [repondant, setRepondant] = useState('');
  const [statut, setStatut] = useState('');
  const [numeroWuri, setNumeroWuri] = useState("");
  const [binaryData, setBinaryData] = useState();

  const [statutPereBiologique, setStatutPereBiologique] = useState('');
  const [statutMereBiologique, setStatutMereBiologique] = useState('');
  const [numeroOrdreResponsable, setNumeroOrdreResponsable] = useState('');
  const [frequenteAnneeEnCours, setFrequenteAnneeEnCours] = useState('');
  const [plusHauteClasseAchevee, setPlusHauteClasseAchevee] = useState('');
  const [categorieSocioPro, setCategorieSocioPro] = useState('');
  const [topCategorieSocioPro, setTopCategorieSocioPro] = useState('');
  const [sousCategorieSocioPro, setSousCategorieSocioPro] = useState('');

  const [numeroOrdreMere, setNumeroOrdreMere] = useState('');

  const [sexe,setSexe]=useState('')

  const [prresence,setPresence]=useState('')
  const [edition,setEdition]=useState('non')


  const [justification,setJustification]=useState('')


  const [sexeCourant,setSexeCourant]=useState('')
  const [sexeC,setSexeC]=useState('')
  const [ageC,setAgeC]=useState('')
  const [ok,setOk]=useState(false)

  const [ok2,setOk2]=useState(false)
  const [ok3,setOk3]=useState(false)

  const uniqueOptions=(items:any[],code:string,label:string)=>Array.from(
    new Map(items.filter(item=>item[code]).map(item=>[
      String(item[code]),
      {key:`${item[code]}#${item[label]}`,value:String(item[label] || item[code])},
    ])).values(),
  )
  const selectedCode=(value:string)=>String(value || '').split('#')[0]
  const regionOptions:any[]=uniqueOptions(territoires,'codeRegion','nomRegion')
  const provinceOptions:any[]=uniqueOptions(
    territoires.filter(item=>String(item.codeRegion)===selectedCode(regionProvenance)),
    'codeProvince','nomProvince',
  )
  const communeOptions:any[]=uniqueOptions(
    territoires.filter(item=>String(item.codeProvince)===selectedCode(provinceProvenance)),
    'codeCommune','nomCommune',
  )
  const localiteOptions:any[]=uniqueOptions(
    territoires.filter(item=>String(item.codeCommune)===selectedCode(communeProvenance)),
    'codeLocalite','libelleLocalite',
  )
  const isOtherProfessionalCategory=String(categorieSocioPro).split('#')[1]?.trim().toLowerCase().startsWith('autre')
  const provenanceInvalid=selectedCode(statut)==='2' && (!regionProvenance || !provinceProvenance || !communeProvenance || !localiteProvenance)
  const otherProfessionalInvalid=isOtherProfessionalCategory && autreCategorieProfessionnelle.trim().length<2

  const loadTerritories=async()=>{
    const key:any=await getRealmKey2()
    const realm=new Realm({path:'rsucollecte.realm',encryptionKey:new Uint8Array(key)})
    setTerritoires(Array.from(realm.objects('localites')).map(item=>JSON.parse(JSON.stringify(item))))
    realm.close()
  }

  useEffect(()=>{
    if(selectedCode(statut)==='1'){
      setPays(''); setRegionProvenance(''); setProvinceProvenance(''); setCommuneProvenance(''); setLocaliteProvenance('')
    }else if(selectedCode(statut)==='2'){
      setPays('')
    }else if(selectedCode(statut)==='3'){
      setRegionProvenance(''); setProvinceProvenance(''); setCommuneProvenance(''); setLocaliteProvenance('')
    }
  },[statut])

  useEffect(()=>{
    if(!isOtherProfessionalCategory) setAutreCategorieProfessionnelle('')
  },[isOtherProfessionalCategory])

  const [ok4,setOk4]=useState(false)
  const [selectedItems2, setSelectedItems2] = useState([]);

  const [selectedItems2M, setSelectedItems2M] = useState([]);


  const [dataI, setDataI2] = useState<[]>([]);

  const [dataIM, setDataI2I] = useState<[]>([]);

  const [confirm2, setConfirm2] = useState(false);

 

  useEffect(() => {
 
      LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, [selectedItems2])



  const onSelectedItemsChang = (items) => {
    setSelectedItems2(items);
  };
  useEffect(()=>{
      console.log('')
    //console.log('current year',Number(new Date().toISOString().split('-')[0]))
  },[date,affAutre,defaultRepondant,lien,photo,mere,lienParenteAvecChefMenage,numeroOrdreResponsable])
  

 const getPresence=async ()=>{
   let pre:any=  await AsyncStorage.getItem("PRESENCE")

   setPresence(pre)

 }

  const info=async ()=>{
     let sexeCt:any=await AsyncStorage.getItem("SEXEC")
     let sexeCourantt:any=await AsyncStorage.getItem("SEXECOURANT")
     let ageCt:any=await AsyncStorage.getItem("AGEC")
     setSexeC(sexeCt)
     setSexeCourant(sexeCourantt)
     setAgeC(ageCt)


     console.log("age courant ==== ",auth?.ageContext)
     console.log("age chef de menage ==== ",ageCt)

     if(Number(auth?.ageContext)>Number(ageCt)){
       setOk(true)
     }

     if((Number(ageC)-Number(auth?.ageContext))<=10){
      setOk2(true)
     }
     if((Number(ageC)-Number(auth?.ageContext))<=12){
      setOk3(true)
     }
     if((Number(ageC)-Number(auth?.ageContext))>=0){
      setOk4(true)
     }

  }

  /*const getWuri=async ()=>{
    let ag:any=  await AsyncStorage.getItem('wuri')
    if(!ag || ag==""){
      setNumeroWuri("")

    }else{
      setNumeroWuri(ag)

    }
  }*/

  const getData=async ()=>{
        const keys :any=await getRealmKey2()
        let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(keys)})
    let section3_2:any= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
    if (section3_2.length>0) {
      setEdition("oui")
    console.log(" section3_2  <========>test ",section3_2[0].listeDocIdentite)
    
    let xN=membres.filter(function(el:any){
      return el.key==section3_2[0].numeroOrdreMere
    })
    setDefaultOrdreMere(xN[0])
    if(section3_2[0].numeroOrdre=="1"){
       setNumeroOrdreResponsable("1")
    }else{
      let x2N=membres.filter(function(el:any){
        return el.key==section3_2[0].numeroOrdreResponsable
      })
      setDefaultOrdreResponsable(x2N[0])
    }
    setSexeCourant(section3_2[0].sexe)

    

    setReferenceDoc(section3_2[0].referenceDocIdentite)
    if(section3_2[0].typeDocIdentite.split("#")[0]=="5"){
      setAffAutre(true)
      setDefaultIdentite({ key: '5', value: 'Autre' })

      setTypeDocPre(section3_2[0].typeDocIdentite.split('#')[1]?.replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase())
    }



    if(section3_2[0].brancheActivite.split("#")[0]=="25"){
     
      setDefaultBrancheActivite({ key: '25#Autre', value: 'Autre' })

      setAutreBrancheActivite(section3_2[0].brancheActivite.split('#')[1]?.replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase())
    }



    if(section3_2[0].typeDocIdentite!==""){
      setRef(true)

    }
    

    setJustification(section3_2[0].justificationActCnib)


    let x1=dataMatrimonial.filter(function(el){
      return el.key==section3_2[0].etatMatrimonial
    })
    setDefaultMatrimonial(x1[0])
    setEtatMatrimonial(section3_2[0].etatMatrimonial)

    let x2=dataParente.filter(function(el){
      return el.key==section3_2[0].lienParenteAvecChefMenage
    })
    setDefaultParente(x2[0])
    if(!x2 ||x2.length==0){
      setRepondant("1#Oui")
    }

    if (section3_2[0].maladieChronique=="1#Oui") {
      setCheckedChronique('first')
      setMaladieChronique("1#Oui")

      let value:any[]=section3_2[0].listeMaladieChronique?.split("-")

      console.log("Les maladies=====> ",value)
     // let tab:any=[]
    //  tab[0]=value[3]
      setSelectedItems2M(value)
      if(value.includes("12#Autre")){
        setAutreMaladie(value[value.length-1].split("#")[1])
        
      }
    } else if(section3_2[0].maladieChronique=="2#Non") {
      setCheckedChronique('second')
      setMaladieChronique("2#Non")
      setSelectedItems2M([])
    }else{
      setCheckedChronique('')
      setMaladieChronique("")
      setSelectedItems2M([])
    }
    let x3=dataRepondant.filter(function(el){
      return el.key==section3_2[0].repondant
    })
    setDefaultRepondant(x3[0])
    if (section3_2[0].lienParenteAvecChefMenage=="1#Chef de ménage") {
      auth?.photoEdit(section3_2[0].photo)
     // setPhoto(true)

    }


    let x4=dataStatut.filter(function(el){
      return el.key==section3_2[0].statut
    })
    setDefaultStatut(x4[0])
    setStatut(String(section3_2[0].statut || '').startsWith('3#') ? '3#Réfugié' : section3_2[0].statut || '')

    let x44=dataTopCategorie.filter(function(el){
      return el.key==section3_2[0].topCategorieSocioPro
    })
    setDefaultTopCategorie(x44[0])

   /* let x444=dataAllSousCategorie.filter(function(el){
      return el.key==section3_2[0].sousCategorieSocioPro
    })
    setDefaultSousCategorie(x444[0])
*/

let x444=dataTravailSalarie.filter(function(el){
  return el.key==section3_2[0].categorieSocioPro
})
setDefaultTravailSalarie(x444[0])


let xt=dataTravailNonSalarie.filter(function(el){
  return el.key==section3_2[0].categorieSocioPro
})
setDefaultTravailNonSalarie(xt[0])


let xnt=dataTravailPas.filter(function(el){
  return el.key==section3_2[0].categorieSocioPro
})
setDefaultTravailPas(xnt[0])
setCategorieSocioPro(section3_2[0].categorieSocioPro || '')



let xba=dataBrancheActivite.filter(function(el){
  return el.key==section3_2[0].serviceOuProduitEmployeur
})
setDefaultBrancheActivite(xba[0])


let xpc=dataTravailPropreCompte.filter(function(el){
  return el.key==section3_2[0].brancheActivite
})
setDefaultTravailPropreCompte(xpc[0])

    let terrain=dataTerrain.filter(function(el){
      return el.key==section3_2[0].terrain
    })
    setDefaultTerrain(terrain[0])
    setTerrain(section3_2[0].terrain || '')

    let lire=dataLire.filter(function(el){
      return el.key==section3_2[0].lire
    })
    setDefaultLire(lire[0])
    setLire(section3_2[0].lire || '')
    let travail=dataTravail.filter(function(el){
      return el.key==section3_2[0].travail
    })
    setDefaultTravail(travail[0])
    setTravail(section3_2[0].travail || '')


    setNumeroWuri(section3_2[0].numeroWuri)
    setNumeroJustificatifWuri(section3_2[0].rid)
    setPays(section3_2[0].paysOrigineRefugie)
    setRegionProvenance(section3_2[0].regionProvenance || '')
    setProvinceProvenance(section3_2[0].provinceProvenance || '')
    setCommuneProvenance(section3_2[0].communeProvenance || '')
    setLocaliteProvenance(section3_2[0].localiteProvenance || '')
    setAutreCategorieProfessionnelle(section3_2[0].autreCategorieProfessionnelle || '')
    setLieuDoc(section3_2[0].lieuDoc)
    
    setYear(section3_2[0].dateDoc.split('-')[2])
    setMonth(section3_2[0].dateDoc.split('-')[1])
    setDay(section3_2[0].dateDoc.split('-')[0])


    
    let x5=dataPere.filter(function(el){
      return el.key==section3_2[0].statutPereBiologique
    })
    setDefaultPere(x5[0])


    let x6=dataMere.filter(function(el){
      return el.key==section3_2[0].statutMereBiologique
    })
    setDefaultMere(x6[0])

    setNumeroOrdreResponsable(section3_2[0].numeroOrdreResponsable)
    
    setNumeroOrdreMere(section3_2[0].numeroOrdreMere)
  
    if(section3_2[0].listeDocIdentite=="6#Aucun"){
      setSelectedItems2(["6#Aucun"])
    }
    else{
      let value=section3_2[0].listeDocIdentite.split("-")
      setSelectedItems2(value)
      let temp=[]

      for (let index = 0; index < value.length; index++) {
     
        temp.push({key: value[index],value: value[index].split("#")[1]})

      }

      let xt = temp.filter(item => item.value !== undefined);
      let xr:any = xt.filter(item => item.key !== undefined);

      setDataI2(xr)

      let x=xr.filter(function(el){
        return el.key==section3_2[0].typeDocIdentite
      })
      setDefaultIdentite(x[0])
  
    }
    if(section3_2[0].handicap.split("-")[0]=="1#Aucun handicap" || section3_2[0].handicap=="1#Aucun handicap"){
      setCheckedH('second')
      setHandicap(false)
    }
    else if (section3_2[0].handicap.split('-')[0]!=="1#Aucun handicap" && section3_2[0].handicap!=="1#Aucun handicap" && section3_2[0].handicap!=="" ) {
       setCheckedH('first')
       setHandicap(true)
       let value=section3_2[0].handicap.split("-")
       let me="5#Mental"
       let mo="2#Moteur(manchot, lépreux, etc.)"
       let vi="3#Visuel"
       let ad="4#Auditif"
       let ab="6#Albinos"
       let na="7#Nanisme"
       let bg="8#Begaiement"
       /*let testAutre=false
       for (let index = 0; index < value.length; index++) {
         if (value[index].includes(au)) {
           testAutre=true
           setAutrePreciser(value[index].split("/")[1])
         }
         
       }
       if (testAutre) {
        setIsSelectedAutres(true)
        
   
      }*/

       if (value.includes(me)) {
        setIsSelectedMental(true)
       // setCheckedMental('first')
       setMental(me)
      }



      if (value.includes(na)) {
        setIsSelectedNamisme(true)
       // setCheckedMental('first')
       setNanisme(na)
      }

      if (value.includes(bg)) {
        setIsSelectedBegaignement(true)
       // setCheckedMental('first')
       setBegaignement(bg)
      }

      if (value.includes(mo)) {
        setIsSelectedMoteur(true)
        setMoteur(mo)
        //setCheckedMoteur('first')
      }
       if (value.includes(vi)) {
        setIsSelectedVisuel(true)
        setVisuel(vi)
        //setCheckedVisuel('first')
      }
       if (value.includes(ad)) {
        setIsSelectedAuditif(true)
       // setCheckedAuditif('first')
       setAuditif(ad)
      }
       if (value.includes(ab)) {
        setIsSelectedAlbinos(true)
        //setCheckedAlbinos('first')
        setAlbinos(ab)
      }
      

              
    } else if(section3_2[0].handicap=="")  {
      setCheckedH('')
      setHandicap(false)
      
    }


    let x7=dataEcole.filter(function(el){
      return el.key==section3_2[0].frequenteAnneeEnCours
    })
    setDefaultEcole(x7[0])

    let x8=dataHautNiveau.filter(function(el){
      return el.key==section3_2[0].plusHauteClasseAchevee
    })
    setDefaultHautNiveau(x8[0])

   /* let x9=dataCategorie.filter(function(el){
      return el.key==section3_2[0].categorieSocioPro
    })
    setDefaultCategorie(x9[0])

    let x11=dataCategorie2.filter(function(el){
      return el.key==section3_2[0].categorieSocioPro
    })
    setDefaultCategorie2(x11[0])*/

   realm.close()
    console.log("Le statut cm===> ",statutCm)
    
  } else {
    //getWuri()
    console.log("Pas de membres")
  }

  }
useEffect(()=>{
 
  getPresence()
  info()
  loadMembers()
  loadTerritories()
 
  getPermis()

  getStatutCm()

  setTimeout(() => {
    getActNaissance()
    
  }, 2000);

  if(Number(auth?.numeroOdreCourant)==1){
    setNumeroOrdreResponsable("1")
    setLienParenteAvecChefMenage("1#Chef de ménage")
    
    
  }
 
  navigation.setOptions({headerRight: () => (
    <View style={{flexDirection:'row'}}>

    {/*auth?.edition=="Oui"? (
    <View style={{marginRight:30}}>
      <AntDesign onPress={()=>{ 
       
      navigation.navigate("Recapitulatif des données saisies")}} style={{}}   color="green" name="caretright" size={30} />
      </View>):(null)*/}
      <Button
          onPress={() =>{  
          
            
            auth?.logout()}}
          title="DECONNEXION"
          color="red"
        />
        </View>
  )})
  setSexe(auth?.sexeCourant)
  //console.log("sexe courant",auth?.sexeCourant)
  setPrenom(auth?.prenomCourant)
  //console.log("age courant ",auth?.ageContext)
  //console.log("numero ordre courant ",auth?.numeroOdreCourant)
  if(auth?.numeroOdreCourant=="1"){
    setRepondant("1#Oui")
 }
 getData()
  
   
    
},[])

  const onSelectedItemsChange = (selectedItems:any) => {
    setDataI2([])
    if(selectedItems.includes("6#Aucun")){

      setSelectedItems2(["6#Aucun"]);
      let x:any=[]
      setDataI2(x)
      setTypeDoc("")
      setReferenceDoc("")
      setLieuDoc("")
      setYear('')
      setMonth('')
      setDay('')

      //selectedItems=[]
     // setSelectedItems2(selectedItems);
      setAucun(true)
      setRef(false)
       
       
       

    }else{

      if(selectedItems.includes("1#CNIB")){
      if( Number(auth?.ageContext)<15){
        customAlert("Incoherence",prenom+" n'a pas l'âge d'obtenir une CNIB")
        selectedItems=[]
        setSelectedItems2(selectedItems);
        setDataI2([])
        setTypeDoc("")
      setReferenceDoc("")
      setLieuDoc("")
      setRef(false)
      }
   
    }
    if(selectedItems.includes("3#Permis")){
      if(Number(auth?.ageContext)<18){
        customAlert("Incoherence",prenom +" n'ayant que "+auth?.ageContext+" ans n'a pas l'age d'obtenir un permis")
        setRef(false)
        selectedItems=[]
        setSelectedItems2(selectedItems);
        setDataI2([])
        setTypeDoc("")
      setReferenceDoc("")
      setLieuDoc("")
      setRef(false)
        
      }else{
        setRef(true)
     
      }
    }
    if(selectedItems.includes("4#Extrait de naissance")){
      if(act=="2#Non"){
        customAlert("Incoherence",prenom+" ne possède pas un acte de naissance selon S3Q8")
        setRef(false)
        selectedItems=[]
        setSelectedItems2(selectedItems);
        setDataI2([])
        setTypeDoc("")
      setReferenceDoc("")
      setLieuDoc("")
      setRef(false)
        
        
      }else{
        setRef(true)
     
      }
    }
    
    
    if(selectedItems.length>0){
      setSelectedItems2(selectedItems);
      let temp=[]

      if(selectedItems.includes("1#CNIB") && act=="2#Non"){
        setCnib(true)
      }

      else{
        setCnib(false)
      }
      for (let index = 0; index < selectedItems.length; index++) {
     
        temp.push({key: selectedItems[index],value: selectedItems[index].split("#")[1]})

      }

      let xt = temp.filter(item => item.value !== undefined);
      let xr:any = xt.filter(item => item.key !== undefined);

      setDataI2(xr)
      console.log("Temp data====>",xr)

      /*   const tableauReformate = temp.map(item => ({
        key: item['key'],
        value: item['value']
      }));
      console.log(" data maping temp=====> ",defaultIdentite)

   const updatedData = temp.map(item => {
        const updatedItem = {
          key: item.key?.replace(/"/g, ''),
          value: item.value?.replace(/"/g, '')
        };
      console.log("Updated data maping=====> ",updatedItem)
        return updatedItem;
      });
      console.log("All Updated data maping=====> ",updatedData)*/

      

        setRef(true)

 

    }
      

    }
    
  };



  const onSelectedItemsChange2 = (selectedItems2:any) => {
    //setDataI2I([])
    

      
    if(selectedItems2.length>0){
      setSelectedItems2M(selectedItems2);
      console.log("===============Les selection maladies=========== ",selectedItems2)
      /*let temp=[]
      for (let index = 0; index < selectedItems.length; index++) {
     
        temp.push({key: selectedItems[index],value: selectedItems[index].split("#")[1]})

      }

      let xt = temp.filter(item => item.value !== undefined);
      let xr:any = xt.filter(item => item.key !== undefined);


      console.log("Temp data====>",xr)*/


 

    }
      

    }
    
  
    return (
      <ScrollView >
  <View style={styles.container}>
    <SectionIntro title="Situation du membre" subtitle="Éducation, santé, activité et situation professionnelle." icon="profile" eyebrow="Membres · 2/2" />

    

   {/*  <View style={{paddingTop:1}}>
     <Text style={(typeDoc.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q10. </Text>Quel est le type de document d'identité de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>
<SelectList
save={'key'}
  maxHeight={250}
  inputStyles={styles.selectT}
  boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
         dropdownTextStyles={styles.drop}  setSelected={(value:any)=>{
    setTypeDoc(value)
  
 if(value=="1#CNIB" || value=="2#Passeport" || value=="3#Permis" || value=="4#Extrait de naissance" ||value!="6#Aucun") {
      setRef(true)
      setAffAutre(false)

    }
  }}
       defaultOption={defaultIdentite}
       placeholder={"Selectionner un type"}
        data={dataIdentite}
      />

</View>*/}

{Number(auth?.ageContext)>=15?(<View>
  <Text style={(selectedItems2.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q10. </Text>Quels sont les documents d'identité de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>

<View  style={{ borderWidth: 2,
        borderColor: '#0000ff',
        borderRadius: 5,
        marginBottom: 16,width:'90%',marginTop:20, padding: 16 , flex: 1}} >


<MultiSelect
        items={items}
        uniqueKey="key"
        
        onSelectedItemsChange={onSelectedItemsChange}
        selectedItems={selectedItems2}
        selectText="Sélectionnez les documents"
        searchInputPlaceholderText="Recherche"
        onChangeInput={(text) => console.log(text)}
        altFontFamily="ProximaNova-Light"
        tagRemoveIconColor="#CCC"
        tagBorderColor="#0000ff"
        tagTextColor="black"
        selectedItemTextColor="black"
        selectedItemIconColor="green"
        itemTextColor="#000"
        displayKey="value"
        selectedItemFontFamily={fonts.Bold}
        itemFontSize={20}
       
        searchInputStyle={{ color: '#CCC' }}
        submitButtonColor="#0000ff"
        submitButtonText="Valider"
      />

        </View>
</View>):(null)}


{ ref?(

<View style={{paddingTop:1,marginBottom:20}}>
<Text style={(selectedItems2.length==0||
    typeDoc.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q10_1. </Text>Quel est le document d'identité principal de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>
<SelectList
 save={"key"}


maxHeight={250}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
dropdownTextStyles={styles.drop}  
setSelected={(value:any)=>{
  setTypeDoc(value)
if(value=="1#CNIB" && edition=="non"){
  setReferenceDoc("B")
  setTypeDoc(value)
}
else if(value=="2#Passeport" && edition=="non"){
  setReferenceDoc("A")
  setTypeDoc(value)


}

}}
  defaultOption={defaultIdentite}
  placeholder={"Selectionner un type"}
   data={dataI}
 />

</View>
):(null)

}
{affAutre?(<View><Text style={(typeDocPre?.length==0 )?[styles.tText,{color:'red'}]:styles.tText}>Préciser le type du document d'identité de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> *</Text>
{(preToucher && typeDocPre?.length<2)?(<Text style={{color:'#dc143c'}}>Au moins deux caractères</Text>):(null)}
<TextInput 
  placeholder='Préciser le type du document' 
  value={typeDocPre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setTypeDoc("5#Autre/"+value)
    setTypeDocPre(value)
  }}
  onFocus={()=>{setPreToucher(true)}}
  
  /></View>
  
 ):(null)}

{ref?(<View>
  {
  ((selectedItems2.includes("1#CNIB") && act.includes("2#Non"))||cnib)?(<View>

<Text style={(   justification.length<10)?[styles.tText,{color:'red'}]:styles.tText}>
<Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q10-2 </Text> {prenom} ne possède pas d'acte de naissance, veuillez expliquer la possession de CNIB sans acte de naissance (10 caractères minimum) *</Text>
   <TextInput 
   
    placeholder='' 

    placeholderTextColor={'black'}
    style={{height:90,borderWidth:2,width:'90%',borderRadius:10,color:'black',marginBottom:20}}


    value={justification}

onChangeText={(value)=>{
  resetTimer()
setJustification(value)

}}
/>
</View>):(null)}






  <View>
    <Text style={(referenceDoc.length<2 ||((typeDoc=="1#CNIB" ||typeDoc=="2#Passeport") &&referenceDoc.length<7) )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q11. </Text> Quelle est le numéro du document d'identité principal de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>

<TextInput 
value={referenceDoc}
  placeholder='Numéro du document' 
 onChangeText={(value)=>{
  resetTimer()
  setReferenceDoc(value)}}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onFocus={()=>{setRefToucher(true)}}
  

  />
    {(refToucher && (referenceDoc.length<2 ||((typeDoc=="1#CNIB" ||typeDoc=="2#Passeport") &&referenceDoc.length<7)))?(<Text style={{color:'#dc143c'}}>Au moins 7 caractères pour CNIB et Passport et 2 caractères pour le reste</Text>):(null)}

    <Text style={(lieuDoc.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q11_1. </Text> Quelle est le lieu d'établissement du document d'identité principal de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>

  <TextInput 
  value={lieuDoc}
  placeholder="Lieu d'etablissement du document" 
  onChangeText={(value)=>{
    resetTimer()
    setLieuDoc(value)}}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onFocus={()=>{setLieuToucher(true)}}
  
  />
      {(lieuToucher && lieuDoc.length<2)?(<Text style={{color:'#dc143c'}}>Au moins deux caractères</Text>):(null)}

  </View>

<Text style={( (year.length<4||day.length!==2||month.length!==2))?[styles.tText,{paddingTop:20,color:'red'}]:[styles.tText,{paddingTop:20}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q11_2. </Text>Quelle est la date d'etablissement du documemnt d'identité principal de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom} </Text> ? *</Text>
         { (focusDate && ((Number(year)>Number(new Date().toISOString().split('-')[0]))||year.length!=4)||(focusDay && day.length!=2)||(focusMonth && month.length!=2))?(<Text style={{color:'#dc143c'}}>Date incorrecte !</Text>):(null)}

 <View style={styles.container2}>

      <TextInput
        style={styles.input}
        placeholder="JJ"
        placeholderTextColor={'black'}
        maxLength={2}
        keyboardType="numeric"
        value={day}
        onChangeText={(text) => {
          resetTimer()
          setDay(text)
          if(text.length==2){
            verifJour(text)
          }
          if(text.length==2 && year.length==4 && month.length==2){
            calculAge(year,month,text)
          }
         
        }}
        onFocus={()=>{setFocusDay(true)}}
      />
      <TextInput
        style={styles.input}
        placeholder="MM"
        maxLength={2}
        placeholderTextColor={'black'}
        keyboardType="numeric"
        value={month}
        onChangeText={(text) => {
          resetTimer()
          setMonth(text)
          if(text.length==2){
            verifMois(text)
          }
          if(text.length==2 && year.length==4 && day.length==2){
            calculAge(year,text,day)
           
          }
         
        }}
        onFocus={()=>{setFocusMonth(true)}}
      />
      <TextInput
        style={styles.input}
        placeholderTextColor={'black'}
        placeholder="AAAA"
        keyboardType="numeric"
        value={year}
        maxLength={4}
        onFocus={()=>{
          setFocusDate(true)
        }}
        onChangeText={(text) => {
          resetTimer()
          
          setYear(text)
          if(text.length==4 && month.length==2 && day.length==2){
            verifiDate(text)
            console.log("Appel de la fonction")
            calculAge(text,month,day)
          }
         
        }}
      />
    </View></View>
  ):(null)}

{Number(auth?.ageContext)>=12?(<View style={{paddingTop:5}}>
<Text style={(etatMatrimonial.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q12. </Text>Quel est le statut matrimonial de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>
<SelectList
save={'key'}
  maxHeight={250}
  inputStyles={styles.selectT}
  boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
         dropdownTextStyles={styles.drop}  setSelected={(value:any)=>{ 
    
    setEtatMatrimonial(value)

     if(lienParenteAvecChefMenage=='2#Conjoint(e)' && (value !=='1#Marié(e) monogame' && value !=='2#Marié(e) polygame' && value!=='3#Union libre' && value!=='')){
      customAlert("Attention!!!", "Ce choix n'est pas conforme avec le statut matrimonial de ce membre,veuillez rectifier")
      setEtatMatrimonial("")
     }

     /*else if(value=='2#Conjoint(e)' && (statutCm !=='1#Marié(e) monogame' && statutCm !=='2#Marié(e) polygame' && statutCm!=='3#Union libre' && statutCm!=='')){
      customAlert("Attention!!!", "Ce choix n'est pas conforme avec l'état matrimonial du chef de ménage"+(statutCm)+",veuillez rectifier")
      setLienParenteAvecChefMenage("")
     }*/

     else if(lienParenteAvecChefMenage=='2#Conjoint(e)' && (statutCm !==value && statutCm!=='')){
      customAlert("Attention!!!", "Ce choix n'est pas conforme avec le statut matrimonial du chef de ménage qui est "+(statutCm.split("#")[1])+",veuillez rectifier")
      setEtatMatrimonial("")
     }
    
  if(value!="4#Célibataire (jamais marié(e))" && auth?.ageContext<12){
    setEtat(true)
   // setEtatMatrimonial("")
  }
  else{
    setEtat(false)
  }
}}
       defaultOption={defaultMatrimonial}
           placeholder={"Selectionner le statut matrimonial"}
            data={dataMatrimonial}
      />

</View>):(null)}
{(etatMatrimonial.length>0 && etat)?(<View>
    <Dialog.Container visible={etat} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
        {prenom} n'a que {auth?.ageContext} ans , confirmez-vous ce choix ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setEtat(false)
        customAlert("Donc veuillez rectifier le choix ou revoir l'age ")
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setEtat(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>
  </View>):(null)}


{Number(auth?.numeroOdreCourant)!==1?(
  <View style={{paddingTop:5}}>
  <Text style={(lienParenteAvecChefMenage.length==0 )?[styles.tText,{color:'red'}]:styles.tText}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q13. </Text>Quel est le lien de parenté de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> avec le chef de ménage ?*</Text>
  <SelectList
  save={'key'}
    maxHeight={340}
    inputStyles={styles.selectT}

dropdownTextStyles={styles.drop}  
    setSelected={async (value:any)=>{
      if (value === '2#Conjoint(e)' && await conflictsWithStoredHeadSex()) {
        customAlert(
          'Incohérence de sexe',
          'Le conjoint ou la conjointe doit être de sexe opposé au chef de ménage. Veuillez rectifier le sexe ou le lien de parenté.',
        )
        setLienParenteAvecChefMenage('')
        return
      }
      setLienParenteAvecChefMenage(value)
      if(value=='1#Chef de ménage')
      {  setRepondant('1#Oui')
         setLien(false)
        setPhoto(true)
       }
       else if(value=='2#Conjoint(e)' && (etatMatrimonial !=='1#Marié(e) monogame' && etatMatrimonial !=='2#Marié(e) polygame' && etatMatrimonial!=='3#Union libre' && etatMatrimonial!=='')){
        customAlert("Attention!!!", "Ce choix n'est pas conforme avec le statut matrimonial de ce membre,veuillez rectifier")
        setLienParenteAvecChefMenage("")
       }

       /*else if(value=='2#Conjoint(e)' && (statutCm !=='1#Marié(e) monogame' && statutCm !=='2#Marié(e) polygame' && statutCm!=='3#Union libre' && statutCm!=='')){
        customAlert("Attention!!!", "Ce choix n'est pas conforme avec l'état matrimonial du chef de ménage"+(statutCm)+",veuillez rectifier")
        setLienParenteAvecChefMenage("")
       }*/

       else if(value=='2#Conjoint(e)' && (statutCm !==etatMatrimonial && statutCm!=='')){
        customAlert("Attention!!!", "Ce choix n'est pas conforme avec le statut matrimonial du chef de ménage qui est "+(statutCm.split("#")[1])+",veuillez rectifier")
        setLienParenteAvecChefMenage("")
       }

      else if(value=='2#Conjoint(e)' && sexeC==sexeCourant){
        customAlert("Attention!!! ","Ce membre est du meme sexe que le chef de ménage,veuillez rectifier")
        setLienParenteAvecChefMenage("")
      }
     
     else if(value=="2#Conjoint(e)" && auth?.sexeCourant=="2#Feminin" && Number(auth?.ageContext)<12){
      setConjoint(true)
      setLien(true)
      setPhoto(false)
      setLienParenteAvecChefMenage("")
      
     }
     else if(value=="2#Conjoint(e)" && auth?.sexeCourant=="1#Masculin" && Number(auth?.ageContext)<12){
      setConjoint(true)
      setLien(true)
      setPhoto(false)
      setLienParenteAvecChefMenage("")
     }
     else if(value=='4#Petit fils/Petite fille' || value=="3#Fils/Fille"){
      if(ok){
        customAlert("Attention !!","La différence d'âge entre ce membre et le chef de ménage est petit,confirmez-vous ce choix ?, veuiller rectifier ou révoir l'age ")
        setLienParenteAvecChefMenage("")
      }

     }
     else if((value=='4#Petit fils/Petite fille' || value=="3#Fils/Fille") && sexeC=="2#Feminin" ){

      if(ok2){

       // setConfirm(true)
       customAlert("Attention !!","La différence d'âge entre ce membre et le chef de ménage est petit,confirmez-vous ce choix ?, veuiller rectifier ou révoir l'age ")
       setLienParenteAvecChefMenage("")

      }
      //customAlert("Attention !! La différence d'âge entre ce membre et le chef de ménage est petit")
      
     }
     else if((value=='4#Petit fils/Petite fille' || value=="3#Fils/Fille") && sexeC=="1#Masculin" ){
      if(ok3){
        //setConfirm(true)
        customAlert("Incoherence !! ","L'âge du chef de ménage est supérieur à l'âge de ce membre, veuiller rectifier")
        setLienParenteAvecChefMenage("")
      }
      //customAlert("Attention !! La différence d'âge entre ce membre et le chef de ménage est petit")
      
     }
     else if((value=='5#Père/mère')){
      if(ok4){

        customAlert("Incoherence !! ","L'âge du chef de ménage est supérieur à l'âge de ce membre, veuiller rectifier")
        setLienParenteAvecChefMenage("")
      }
       
     }





    else{
      setLien(true)
      setPhoto(false)
        }   }}
         boxStyles={styles.select}
         defaultOption={defaultParente}
             placeholder={"Selectionner le lien"}
              data={dataParente}
        />
  
  </View>
):(null)}
  {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  
  <Dialog.Container visible={aucun} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
        Etes-vous sur que {prenom} ne possède aucun document ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setAucun(false)
        setSelectedItems2([]);

       // customAlert("Donc veuillez rectifier le choix ou revoir l'age ")
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setAucun(false)
        setRef(false)

       /* if(act=="1#Oui"){
          customAlert("Incoherence",prenom+" possède un acte de naissance, veuillez choisir donc acte de naissance comme document d'identité")
          setRef(true)
          setSelectedItems2([]);
          
        }else{
         
       
        }*/
         
      }} 
      label="Oui" />
     
    </Dialog.Container>

{conjoint?(<View>
    <Dialog.Container visible={conjoint} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
        {prenom} n'a que {auth?.ageContext} ans , confirmez-vous ce choix ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConjoint(false)
        customAlert("Donc veuillez rectifier le choix ou revoir l'age ")
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setConjoint(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>
  </View>):(null)}
{(Number(auth?.numeroOdreCourant)!=1 && Number(auth?.ageContext)>=10)?(<View style={{paddingTop:5}}>
  <Text><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q14. </Text>
    <Text style={(repondant.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> est-il un représentant du ménage ? *</Text>
</Text>
 {lien ? (<SelectList
 inputStyles={styles.selectT}
 boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
        dropdownTextStyles={styles.drop}save={'key'}
 defaultOption={ defaultRepondant}
  maxHeight={200}
  setSelected={(value:any)=>{  
    setRepondant(value)
    if(value=='1#Oui')
  { 
    //setPhoto(true)
  }
  else{
       setPhoto(false)}   }}
       
           placeholder={"Selectionner une réponse"}
            data={dataRepondant}
      />):null}


</View>):(null)}

 
<Dialog.Container visible={confirm} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      La différence d'âge entre ce membre et le chef de ménage est petit,confirmez-vous ce choix ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm(false)
        customAlert("Veuillez corriger")
        setLienParenteAvecChefMenage("")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setConfirm(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>
<View >

    {((Number(auth?.numeroOdreCourant)==1) && (prresence.includes("1#Présent vu")))?(<SectionTree/>):(null)}

   
</View>

<View style={{paddingTop:5}}>
<Text style={(statut.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q15. </Text>Quel est le statut de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>
<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={200}
  setSelected={(value:any)=>{setStatut(value)}}
       defaultOption={defaultStatut}
           placeholder={"Selectionner le statut"}
            data={dataStatut}
      />
</View>

{selectedCode(statut)==="2" ?(<View>
  <Text style={regionProvenance.length===0?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q15_2. </Text>Région de provenance *</Text>
  <SelectList save={'key'} inputStyles={styles.selectT} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}} dropdownTextStyles={styles.drop} setSelected={(value:any)=>{setRegionProvenance(value);setProvinceProvenance('');setCommuneProvenance('');setLocaliteProvenance('')}} defaultOption={regionOptions.find(item=>item.key===regionProvenance)} placeholder={'Sélectionner la région'} data={regionOptions}/>
  <Text style={provinceProvenance.length===0?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q15_3. </Text>Province de provenance *</Text>
  <SelectList save={'key'} inputStyles={styles.selectT} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}} dropdownTextStyles={styles.drop} setSelected={(value:any)=>{setProvinceProvenance(value);setCommuneProvenance('');setLocaliteProvenance('')}} defaultOption={provinceOptions.find(item=>item.key===provinceProvenance)} placeholder={'Sélectionner la province'} data={provinceOptions}/>
  <Text style={communeProvenance.length===0?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q15_4. </Text>Commune de provenance *</Text>
  <SelectList save={'key'} inputStyles={styles.selectT} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}} dropdownTextStyles={styles.drop} setSelected={(value:any)=>{setCommuneProvenance(value);setLocaliteProvenance('')}} defaultOption={communeOptions.find(item=>item.key===communeProvenance)} placeholder={'Sélectionner la commune'} data={communeOptions}/>
  <Text style={localiteProvenance.length===0?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q15_5. </Text>Localité de provenance *</Text>
  <SelectList save={'key'} inputStyles={styles.selectT} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}} dropdownTextStyles={styles.drop} setSelected={(value:any)=>setLocaliteProvenance(value)} defaultOption={localiteOptions.find(item=>item.key===localiteProvenance)} placeholder={'Sélectionner la localité'} data={localiteOptions}/>
</View>):(null)}

{selectedCode(statut)==="3" ?(<View>

  <Text style={( pays?.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q15_1. </Text>Quel est le pays d'origine de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> *</Text>
   {(nomToucher && pays?.length<2)?(<Text style={{color:'#dc143c'}}>Au moins deux caractères</Text>):(null)}


<TextInput 
    placeholder='Pays' 
   
    placeholderTextColor={'black'}
    style={[styles.tInput]}
    value={pays}
   
    autoCapitalize="characters"
     keyboardType="ascii-capable"
    onFocus={()=>{setNomT(true)}}
    onChangeText={(value)=>{
      resetTimer()
      setPays(value.replace(/[0-9]/g, ''))}}
    
    />


</View>):(null)}


{/*{numeroWuri.length>0? (<View>
  <Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q16. </Text>Quel est le numéro WURI/Identifiant unique de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?</Text>

  <TextInput 
value={numeroWuri}
  placeholder={'Entrer le numéro WURI' }
  editable={false}
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  onChangeText={(value)=>{setNumeroWuri(value)}}
  
/>
</View>):(null)}

{numeroJustufcatifWuri.length>0? (
  <View>
    <Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q16. </Text>Quel est le numéro justificatif WURI <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?</Text>
<TextInput
          value={numeroJustufcatifWuri}
          placeholder={'Entrer le numéro Justificatif WURI'}
          editable={false}
          placeholderTextColor={'black'}
          style={[styles.tInput, { backgroundColor: 'gray' }]}
          onChangeText={(value) => { setNumeroJustificatifWuri(value) }}

        /></View>):(null)}

*/}



{Number(auth?.ageContext)<18 ?(<View style={{paddingTop:5}}>
<Text style={(statutPereBiologique.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q17. </Text>Le père biologique de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> est-il : *</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={200}
  setSelected={(value:any)=>{  setStatutPereBiologique(value)   }}
       defaultOption={defaultPere}
           placeholder={"Selectionner une réponse"}
            data={dataPere}
      />
</View>):(null)}
{Number(auth?.ageContext)<18 ?(<View style={{paddingTop:5,marginBottom:10}}>
<Text style={(statutMereBiologique.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q18. </Text>La mère biologique de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> est-elle : *</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={200}
  setSelected={(value:any)=>{ 
    setStatutMereBiologique(value)
    if(value=='1#Vivante dans le ménage')
  { 
    setMere(true)}
  else{
       setMere(false)}   }}
       defaultOption={defaultMere}
           placeholder={"Selectionner une réponse"}
            data={dataMere}
      />
</View>):(null)}

{(mere && Number(auth?.ageContext)<=17) ?(
  
  <View style={{paddingTop:5}}>
<Text style={(numeroOrdreMere.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q19. </Text>Quel est numero d'ordre de la mère biologique  de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>
<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={200}
  setSelected={(value:any)=>{ setNumeroOrdreMere(value)    }}
      defaultOption={defaultOrdreMere}
           placeholder={"Selectionner une réponse"}
            data={membre2}
      />
</View>
 
):(null)
  }

{(Number(auth?.ageContext)<=17 && statutMereBiologique!="1#Vivante dans le ménage" && Number(auth?.numeroOdreCourant)!==1)?(
<View style={{paddingTop:5}}>
<Text style={(numeroOrdreResponsable.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q20. </Text>Quel est numero d'ordre de la personne responsable de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>
<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={200}
  setSelected={(value:any)=>{ setNumeroOrdreResponsable(value)    }}
       defaultOption={defaultOrdreResponsable}
           placeholder={"Selectionner une réponse"}
            data={membre}
      />
</View>):(null)}


  {/*
  (Number(auth?.ageContext)<=15 && statutMereBiologique!="1#Vivante dans le ménage")?(
    <View>
        <Text style={styles.tText}>Quel est numéro d'ordre de la personne responsable de <Text style={{color:'white',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>
        <TextInput 
  value={numeroOrdreResponsable}
  keyboardType='numeric'
  placeholderTextColor={'black'}
  style={styles.tInput}
  
 
  placeholder={"Quel est le numéro d'ordre de la personne responsable de "+prenom} 
  onChangeText={(value)=>{

    if(Number(value)>99 ){
      customAlert('Le numero doit pas depassé 99')
    }
    else if(Number(value)<100){
      setNumeroOrdreResponsable(value)
    }
  }}
  
  />

    </View>
   ):(null)*/}
    {Number(auth?.numeroOdreCourant)==1?(<View style={{paddingTop:5}}>
<Text style={terrain.length==0?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q21. </Text>Y'a t-il une personne dans le ménage qui possède un terrain non bâti ? </Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={250}
  setSelected={(value:any)=>{setTerrain(value)}}
       defaultOption={defaultTerrain}
           placeholder={"Selectionner une réponse"}
            data={dataTerrain}
      />

</View>):(null)}

<Text style={(checkedH.length==0 )?[styles.tText,{color:'red',marginTop:10}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q22. </Text>
<Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> souffre t-il/elle d'un handicap ? *
      </Text>

  <View style={styles.radioRow}>
      <TouchableOpacity
        style={[styles.radioBtn, checkedH === 'first' && styles.radioBtnSelected]}
        onPress={() => { setCheckedH('first'); setHandicap(true); }}
        activeOpacity={0.75}>
        <View style={[styles.radioCircle, checkedH === 'first' && styles.radioCircleSelected]}>
          {checkedH === 'first' && <View style={styles.radioCircleInner} />}
        </View>
        <Text style={[styles.radioBtnText, checkedH === 'first' && styles.radioBtnTextSelected]}>Oui</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.radioBtn, checkedH === 'second' && styles.radioBtnSelected]}
        onPress={() => {
          setCheckedH('second'); setHandicap(false); setHandicapPrincipal([]);
          setVisuel(""); setMental(''); setNanisme('');
          setBegaignement(''); setMoteur(''); setAlbinos(''); setAuditif('');
        }}
        activeOpacity={0.75}>
        <View style={[styles.radioCircle, checkedH === 'second' && styles.radioCircleSelected]}>
          {checkedH === 'second' && <View style={styles.radioCircleInner} />}
        </View>
        <Text style={[styles.radioBtnText, checkedH === 'second' && styles.radioBtnTextSelected]}>Non</Text>
      </TouchableOpacity>
  </View>
{ handicap? ( <View style={{width:'90%'}}>
 <Text style={((visuel+moteur+albinos+mental+auditif+autrePreciser+nanisme+begaignement).length==0 )?[styles.tText,{color:'red'}]:styles.tText}> Handicap(s) de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> *</Text>

 <View style={{flexDirection:'row',width:'90%',marginTop:10,marginBottom:15}}>
   
      <CheckOption
          value={isSelectedVisuel}
          onValueChange={(value)=>{ setIsSelectedVisuel(value); setVisuel(value ? "3#Visuel" : ''); }}
          label="Visuel"
        />

      <CheckOption
          value={isSelectedAuditif}
          onValueChange={(value)=>{ setIsSelectedAuditif(value); setAuditif(value ? "4#Auditif" : ''); }}
          label="Auditif"
        />
     


   </View>




   <View style={{flexDirection:'row',width:'90%',marginTop:10,marginBottom:15}}>

      <CheckOption
          value={isSelectedMental}
          onValueChange={(value)=>{ setIsSelectedMental(value); setMental(value ? "5#Mental" : ''); }}
          label="Mental"
        />
      <CheckOption
          value={isSelectedAlbinos}
          onValueChange={(value)=>{ setIsSelectedAlbinos(value); setAlbinos(value ? "6#Albinos" : ''); }}
          label="Albinos"
        />
    
   </View>

  



  <View style={{flexDirection:'row',width:'90%',marginTop:10,marginBottom:15}}>

      <CheckOption
          value={isSelectedNanisme}
          onValueChange={(value)=>{ setIsSelectedNamisme(value); setNanisme(value ? "7#Nanisme" : ''); }}
          label="Nanisme"
        />
      <CheckOption
          value={isSelectedBegaignement}
          onValueChange={(value)=>{ setIsSelectedBegaignement(value); setBegaignement(value ? "8#Begaiement" : ''); }}
          label="Begaiement"
        />
    
   </View>


      <CheckOption
          value={isSelectedMoteur}
          onValueChange={(value)=>{ setIsSelectedMoteur(value); setMoteur(value ? "2#Moteur(manchot, lépreux, etc.)" : ''); }}
          label="Moteur(manchot, lépreux, etc.)"
        />
   {/*<View style={styles.checkboxContainer}>
        <CheckBox
       
          value={isSelectedAutres}
          onValueChange={(value)=>{
            setIsSelectedAutres(value)
            if(value!=true){
              console.log("")
            }
            
          
          }}
          style={styles.checkbox}
        />
        <Text style={styles.label3}>Autres</Text>

      
       
        </View>*/}
 {/*<MultipleSelectList 
       boxStyles={{borderColor:'white'}}
        setSelected={(val) => setHandicapPrincipal(val) } 
        data={DATA} 
        save="key"
        label="handicaps"
        onSelect={() =>{console.log(handicapPrincipal)} } 
       placeholder="Handicaps"
          />*/}
     {/*<SelectionMultiple/>*/}
 </View>):(null)}



 <Text style={( checkedChronique?.length==0 )?[styles.tText,{marginTop:10,color:'red'}]:[styles.tText,{marginTop:10}]}>
 
 <Text><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q22_1. </Text> <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> souffre-t-il/telle d'une maladie chronique ? *
      </Text>
 </Text>



  <View style={styles.radioRow}>
      <TouchableOpacity
        style={[styles.radioBtn, checkedChronique === 'first' && styles.radioBtnSelected]}
        onPress={() => { setCheckedChronique('first'); setMaladieChronique('1#Oui'); }}
        activeOpacity={0.75}>
        <View style={[styles.radioCircle, checkedChronique === 'first' && styles.radioCircleSelected]}>
          {checkedChronique === 'first' && <View style={styles.radioCircleInner} />}
        </View>
        <Text style={[styles.radioBtnText, checkedChronique === 'first' && styles.radioBtnTextSelected]}>Oui</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.radioBtn, checkedChronique === 'second' && styles.radioBtnSelected]}
        onPress={() => {
          setCheckedChronique('second'); setMaladieChronique('2#Non');
          setDataI2I([]); setSelectedItems2M([]); setAutreMaladie('');
        }}
        activeOpacity={0.75}>
        <View style={[styles.radioCircle, checkedChronique === 'second' && styles.radioCircleSelected]}>
          {checkedChronique === 'second' && <View style={styles.radioCircleInner} />}
        </View>
        <Text style={[styles.radioBtnText, checkedChronique === 'second' && styles.radioBtnTextSelected]}>Non</Text>
      </TouchableOpacity>
  </View>

{maladieChronique=="1#Oui"?(<View>
  <Text style={(selectedItems2M.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q22_2. </Text>Veuillez selectionner la ou les maladies chroniques dont souffre <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> *</Text>

<View  style={{ borderWidth: 2,
        borderColor: '#0000ff',
        borderRadius: 5,
        marginBottom: 16,width:'90%',marginTop:20, padding: 16 , flex: 1}} >


<MultiSelect
        items={dataChronique}
        uniqueKey="key"
        
        onSelectedItemsChange={onSelectedItemsChange2}
        selectedItems={selectedItems2M}
        selectText="Sélectionnez les différentes maladies"
        searchInputPlaceholderText="Recherche"
        onChangeInput={(text) => console.log(text)}
        altFontFamily="ProximaNova-Light"
        tagRemoveIconColor="#CCC"
        tagBorderColor="#0000ff"
        tagTextColor="black"
        selectedItemTextColor="black"
        selectedItemIconColor="green"
        itemTextColor="#000"
      
        displayKey="value"
        selectedItemFontFamily={fonts.Bold}
        itemFontSize={20}
       
        searchInputStyle={{ color: '#CCC' }}
        submitButtonColor="#0000ff"
        submitButtonText="Valider"
      />

        </View>

        {selectedItems2M.includes("12#Autre")?(
          <View>
            <Text style={( autreMaladie?.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q22_3. </Text>Préciser la maladie </Text>
         
         
         <TextInput 
             placeholder='' 
            
             placeholderTextColor={'black'}
             style={[styles.tInput]}
             value={autreMaladie}
            
             autoCapitalize="characters"
              keyboardType="ascii-capable"
            
             onChangeText={(value)=>{
              resetTimer()
              setAutreMaladie(value.replace(/[0-9]/g, '').toUpperCase())}}
             
             />

          </View>
          

        ):(null)}
</View>):(null)}


{Number(auth?.ageContext)>=3?(
  <View style={{paddingTop:5}}>
 <Text style={(lire.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q23. </Text><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> sait-il/elle lire et ecrire dans une langue quelconque ? * </Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={250}
       setSelected={(value:any)=>{
        if(value=="2#Non"){
         setLire(value)
     
         if(plusHauteClasseAchevee=="21#6ème"||plusHauteClasseAchevee=="22#5ème"||plusHauteClasseAchevee=="23#4ème"||plusHauteClasseAchevee=="24#3ème"||plusHauteClasseAchevee=="25#2nde"||plusHauteClasseAchevee=="26#1ère"||plusHauteClasseAchevee=="27#Tle"||plusHauteClasseAchevee=="31#Supérieur"||plusHauteClasseAchevee=="41#Professionnel avant CEP"||plusHauteClasseAchevee=="42#Professionnel après CEP"||plusHauteClasseAchevee=="43#Professionnel Secondaire après BEPC"){
          
           setConfirm2(true)
          }
     
        }
       
        else{
         setLire(value)
        }
         
       
       }}
       defaultOption={defaultLire}
           placeholder={"Selectionner une réponse"}
            data={dataLire}
      />

</View>):(null)}


{Number(auth?.ageContext)>=3?(<View style={{paddingTop:5}}>
 <Text style={(frequenteAnneeEnCours.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q24. </Text><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> frequente-t-il/elle une école formelle cette année scolaire en cours ? *</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={250}
  setSelected={(value:any)=>{
    
    if((value!=="00#Aucune" || value!=="01#École maternelle" || value!=="11#CP1"||value!=="12#CP2") && lire=="2#Oui"){
      customAlert("Avec ce niveau "+prenom+" dévrait pouvoir lire ou écrie, veuillez revoir la question S3Q23")
    }
    setFrequenteAnneeEnCours(value)
  }}
       defaultOption={defaultEcole}
           placeholder={"Selectionner une réponse"}
            data={dataEcole}
      />

</View>):(null)}

{Number(auth?.ageContext)>=3?(<View style={{paddingTop:5}}>
<Text style={(plusHauteClasseAchevee.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q25. </Text>Quelle est la plus haute classe achevée avec succès par <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={650}
  setSelected={(value:any)=>{
    setPlusHauteClasseAchevee(value)

    if(lire=="2#Non"){
      if(value=="21#6ème"||value=="22#5ème"||value=="23#4ème"||value=="24#3ème"||value=="25#2nde"||value=="26#1ère"||value=="27#Tle"||value=="31#Supérieur"||value=="41#Professionnel avant CEP"||value=="42#Professionnel après CEP"||value=="43#Professionnel Secondaire après BEPC"){
     
        setConfirm2(true)
       }

    }

    if(Number(auth?.ageContext)<18 &&(value=="27#Tle" ||value=="31#Supérieur" ||value=="41#Professionnel avant CEP" ||value=="42#Professionnel après CEP" ||value=="43#Professionnel Secondaire après BEPC")){
        setConjoint(true)
    }

 
    if(Number(auth?.ageContext)<6 &&(value=="27#Tle" ||value=="31#Supérieur"  ||value=="21#6ème"  ||value=="22#5ème"  ||value=="23#4ème"  ||value=="24#3ème"  ||value=="25#2nde"  ||value=="26#1ère"||value=="41#Professionnel avant CEP" ||value=="42#Professionnel après CEP" ||value=="43#Professionnel Secondaire après BEPC")){
      customAlert("Incoherence","Niveau elevé pour un enfant de moins de 6 ans")

      setPlusHauteClasseAchevee("")
    }

  }}
       
           placeholder={"Selectionner une réponse"}
          
                          
            data={dataHautNiveau}
            defaultOption={defaultHautNiveau}
      />

</View>):(null)}
{(Number(auth?.ageContext))>=15?(<View style={{paddingTop:5}}>
 <Text style={(travail.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Black}}>S3Q3_2 {prenom}</Text> travaille t-il/elle  ? * </Text>

<SelectList
 inputStyles={styles.selectT}
 boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
        dropdownTextStyles={styles.drop}save={'key'}
  maxHeight={250}
  setSelected={(value:any)=>{
    
    setTravail(value)
    setCategorieSocioPro("")
    setBrancheActivite("")
    setServiceOuProduitEmployeur("")
  }}
       defaultOption={defaultTravail}
           placeholder={"Selectionner une réponse"}
            data={dataTravail}
      />

</View>):(null)}


{travail=="1#Oui-salarié"?(<View style={{paddingTop:5}}>
<Text style={(categorieSocioPro.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Black}}>S3Q26_2 </Text>Quelle est la categorie socio-professionnelle de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={350}
  setSelected={(value:any)=>{setCategorieSocioPro(value);setAutreCategorieProfessionnelle('')}}
       
           placeholder={"Selectionner une catégorie"}
            data={dataTravailSalarie}
            defaultOption={defaultTravailSalarie}
      />

</View>):(null) }
{(travail=="2#Oui-non salarié")?(<View style={{paddingTop:5}}>
<Text style={(categorieSocioPro.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Black}}>S3Q26_2</Text>Quelle est la categorie socio-professionnelle de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={350}
  setSelected={(value:any)=>{setCategorieSocioPro(value);setAutreCategorieProfessionnelle('')}}
       
           placeholder={"Selectionner une categorie"}
            data={dataTravailNonSalarie}
            defaultOption={defaultTravailNonSalarie}
      />

</View>):(null)}
{(travail=="3#Non")?(<View style={{paddingTop:5}}>
<Text style={(categorieSocioPro.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Black}}>S3Q26_2</Text>Quelle est la categorie socio-professionnelle de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?*</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}
  maxHeight={350}
  setSelected={(value:any)=>{setCategorieSocioPro(value);setAutreCategorieProfessionnelle('')}}
       
       
           placeholder={"Selectionner une categorie"}
            data={dataTravailPas}
            defaultOption={defaultTravailPas}
      />

</View>):(null)}

{isOtherProfessionalCategory ?(<View style={{paddingTop:5}}>
  <Text style={autreCategorieProfessionnelle.trim().length<2?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q26_2_1. </Text>Autre catégorie professionnelle à préciser *</Text>
  <TextInput value={autreCategorieProfessionnelle} placeholder={'Préciser la catégorie professionnelle'} placeholderTextColor={'black'} style={styles.tInput} onChangeText={(value)=>setAutreCategorieProfessionnelle(value)}/>
</View>):(null)}


{/* La branche =============================================================*/}

{travail=="1#Oui-salarié"?(<View style={{paddingTop:5}}>
<Text style={(serviceOuProduitEmployeur.length==0 )?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q26. </Text>
 
  Quels produits (ou services) principaux l’employeur ou l’entreprise dans laquelle <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text>  a exercé son emploi fabrique (ou fournit) t-il ?*</Text>

<SelectList
save={'key'}
inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}  maxHeight={350}
  setSelected={(value:any)=>{setServiceOuProduitEmployeur(value)}}
       
           placeholder={"Selectionner une branche d'activité"}
            data={dataBrancheActivite}
            defaultOption={defaultBrancheActivite}
      />

</View>):(null)}

 {/* La branche =============================================================*/}  
{travail=="2#Oui-non salarié"?(<View style={{paddingTop:5}}>
<Text style={(brancheActivite.length==0 )?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q26_1. </Text>
Dans quelle branche d'activité <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> travaille-t-il principalement
 ?*
</Text>

<SelectList

inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       dropdownTextStyles={styles.drop}save={'key'}
  maxHeight={350}
  setSelected={(value:any)=>{setBrancheActivite(value)}}
       
           placeholder={"Selectionner une branche d'activité"}
            data={dataTravailPropreCompte}
            defaultOption={defaultTravailPropreCompte}
      />

</View>):(null)}



{brancheActivite.includes("25#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={autreBrancheActivite}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setBrancheActivite("25#Autre/"+value)
    setAutreBrancheActivite(value)
  }}
  
  /></View>
  
 ):(null)}


 {/* La branche =============================================================*/}  


 <Dialog.Container visible={confirm2} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr que  <Text style={{color:'green',fontFamily:fonts.Bold}}> {prenom} </Text> ne sait lire ni écrire dans une langue quelconque ? 
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm2(false)
        setLire('')
        customAlert("Correction requise","Veuillez vous rassurer et corriger")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setConfirm2(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>

<View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:10,width:'90%'}}>
{/*<TouchableOpacity

style={{
backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,
marginRight:6


}}
onPress={()=>{navigation.navigate('Sections')}}>
  
 
<AntDesign style={{paddingLeft:30}} color="white" name="menufold" size={30} />

</TouchableOpacity>*/}
<TouchableOpacity
style={{
backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,
marginRight:10

}}
onPress={async ()=>{
  let x=[]
  if (handicap) {
    if(visuel.length>0){
      x.push(visuel)
    }
    if(mental.length>0){
      x.push(mental)
    }
    if(auditif.length>0){
      x.push(auditif)
    }
    if(moteur.length>0){
      x.push(moteur)
    }

    if(nanisme.length>0){
      x.push(nanisme)
    }
    if(begaignement.length>0){
      x.push(begaignement)
    }
    if(albinos.length>0){
      x.push(albinos)
    }
    if(autres.length>0){
      x.push(autres)
    }
  } else {
    x.push("1#Aucun handicap")
    
  }
  let hand=""
  if(x.length==1){
    hand=x[0]
  }
  else if(x.length>1){
    hand=x[0]
  for (let index = 1; index < x.length; index++) {
    hand=hand+"-"+x[index]
    
  }

  }


  let doc=""
  if(selectedItems2.length==1){
    doc=selectedItems2[0]
  }
  else if(selectedItems2.length>1){
    doc=selectedItems2[0]
  for (let index = 1; index < selectedItems2.length; index++) {
    doc=doc+"-"+selectedItems2[index]
    
  }

  }

  let maladies=""
  if(selectedItems2M.length==1){
    maladies=selectedItems2M[0]
  }
  else if(selectedItems2M.length>1){
    maladies=selectedItems2M[0]
  for (let index = 1; index < selectedItems2M.length; index++) {
    maladies=maladies+"-"+selectedItems2M[index]
    
  }
  if(autreMaladie.length>0){
    maladies=maladies+"-13#"+autreMaladie
  }

  }

  console.log("======================> MAladies ",maladies)

  
  let exist:any=[]
  const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
 
  if(exist.length>0){
   
   // console.log("section3_2 existante",exist[0].handicap)
    setSave(true)
    setBinaryData(exist[0].photo)
 
    realm.write(() => {
      exist[0].photo = auth?.photo;
      exist[0].typeDocIdentite=typeDoc,
      exist[0].referenceDocIdentite=referenceDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
      exist[0].etatMatrimonial=etatMatrimonial,
      exist[0].lienParenteAvecChefMenage=lienParenteAvecChefMenage,
      exist[0].repondant=repondant,
      exist[0].statut=statut,
      exist[0].dateDoc=day+'-'+month+'-'+year,
      exist[0].lieuDoc=lieuDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase()
     // exist[0].numeroWuri=numeroWuri,
    //  exist[0].rid=numeroJustufcatifWuri,
      exist[0].statutPereBiologique=statutPereBiologique,
      exist[0].statutMereBiologique=statutMereBiologique,
      exist[0].numeroOrdreResponsable=numeroOrdreResponsable,
      exist[0].numeroOrdreMere=numeroOrdreMere,
      exist[0].frequenteAnneeEnCours=frequenteAnneeEnCours,
      exist[0].plusHauteClasseAchevee=plusHauteClasseAchevee,
      exist[0].categorieSocioPro=categorieSocioPro,
      exist[0].handicap=hand,
      exist[0].listeDocIdentite=doc,
      exist[0].terrain=terrain,
      exist[0].paysOrigineRefugie=pays,
      exist[0].regionProvenance=regionProvenance,
      exist[0].provinceProvenance=provinceProvenance,
      exist[0].communeProvenance=communeProvenance,
      exist[0].localiteProvenance=localiteProvenance,
      exist[0].autreCategorieProfessionnelle=autreCategorieProfessionnelle,
      exist[0].lire=lire,
      exist[0].travail=travail,
      exist[0].listeMaladieChronique=maladies,
      exist[0].maladieChronique=maladieChronique,
      exist[0].brancheActivite=brancheActivite,
      exist[0].serviceOuProduitEmployeur=serviceOuProduitEmployeur,
      exist[0].justificationActCnib=justification

      
})




  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section3_2', {
           typeDocIdentite:typeDoc,
            referenceDocIdentite:referenceDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
            etatMatrimonial:etatMatrimonial,
            lienParenteAvecChefMenage:lienParenteAvecChefMenage,
            repondant:repondant,
            statut:statut,
            dateDoc:day+'-'+month+'-'+year,
            lieuDoc:lieuDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
           // numeroWuri:numeroWuri,
           // rid:numeroJustufcatifWuri,
            statutPereBiologique:statutPereBiologique,
            statutMereBiologique:statutMereBiologique,
            numeroOrdreResponsable:numeroOrdreResponsable,
            numeroOrdreMere:numeroOrdreMere,
            frequenteAnneeEnCours:frequenteAnneeEnCours,
            plusHauteClasseAchevee:plusHauteClasseAchevee,
            categorieSocioPro:categorieSocioPro,
            handicap:hand,
            listeDocIdentite:doc,
            numeroMenage:auth?.menageCourant.code,
            photo:auth?.photo,
            paysOrigineRefugie:pays,
            regionProvenance:regionProvenance,
            provinceProvenance:provinceProvenance,
            communeProvenance:communeProvenance,
            localiteProvenance:localiteProvenance,
            autreCategorieProfessionnelle:autreCategorieProfessionnelle,
            numeroOrdre:auth?.numeroOdreCourant.toString(),
            terrain:terrain,
            lire:lire,
            maladieChronique:maladieChronique,
            travail:travail,
            brancheActivite:brancheActivite,
            listeMaladieChronique:maladies,
            serviceOuProduitEmployeur:serviceOuProduitEmployeur,
            justificationActCnib:justification
  
       
      })
      ; 
    })
    

  }
  realm.close()
  
  navigation.navigate('Membres du ménage (1/2)')}}>
<AntDesign style={{paddingLeft:30}} color="white" name="caretleft" size={30} />

</TouchableOpacity>

{/*<TouchableOpacity
style={{
backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,
marginLeft:10,
marginRight:10
}}

onPress={()=>{
let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm'})
  exist=realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOrdre}'`)
  let hand=""
    for (let index = 0; index < auth?.handicapPrincipal.length; index++) {
      hand=hand+"/"+auth?.handicapPrincipal[index]
      
    }
  if(exist.length>0){
   
    console.log("section3_2 existante",exist[0].handicap)
    setSave(true)
    setBinaryData(exist[0].photo)
 
    realm.write(() => {
      exist[0].photo = auth?.photo;
      exist[0].typeDocIdentite=typeDoc,
      exist[0].referenceDocIdentite=referenceDoc,
      exist[0].etatMatrimonial=etatMatrimonial,
      exist[0].lienParenteAvecChefMenage=lienParenteAvecChefMenage,
      exist[0].repondant=repondant,
      exist[0].statut=statut,
      exist[0].numeroWuri=numeroWuri,
      exist[0].statutPereBiologique=statutPereBiologique,
      exist[0].statutMereBiologique=statutMereBiologique,
      exist[0].numeroOrdreResponsable=numeroOrdreResponsable,
      exist[0].frequenteAnneeEnCours=frequenteAnneeEnCours,
      exist[0].plusHauteClasseAchevee=plusHauteClasseAchevee,
      exist[0].categorieSocioPro=categorieSocioPro,
      exist[0].handicap=hand
      //exist[0].numeroOrdre=auth?.numeroOrdre
})




  customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section3_2', {
           typeDocIdentite:typeDoc,
            referenceDocIdentite:referenceDoc,
            etatMatrimonial:etatMatrimonial,
            lienParenteAvecChefMenage:lienParenteAvecChefMenage,
            repondant:repondant,
            statut:statut,
            numeroWuri:numeroWuri,
            statutPereBiologique:statutPereBiologique,
            statutMereBiologique:statutMereBiologique,
            numeroOrdreResponsable:numeroOrdreResponsable,
            frequenteAnneeEnCours:frequenteAnneeEnCours,
            plusHauteClasseAchevee:plusHauteClasseAchevee,
            categorieSocioPro:categorieSocioPro,
            handicap:hand,
            numeroMenage:auth?.menageCourant.code,
            photo:auth?.photo,
            numeroOrdre:auth?.numeroOrdre.toString()
  
       
      })
      ; 
    })
    realm.close()

  }
 
  
}}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>*/}


<TouchableOpacity
style={{backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
marginRight:10,
paddingTop:10,
marginBottom:10,}}

onPress={async ()=>{
if(await valideDate(day, month, year)){

  let x=[]
  if (handicap) {
    if(visuel.length>0){
      x.push(visuel)
    }
    if(mental.length>0){
      x.push(mental)
    }
    if(auditif.length>0){
      x.push(auditif)
    }
    if(moteur.length>0){
      x.push(moteur)
    }
    if(nanisme.length>0){
      x.push(nanisme)
    }
    if(begaignement.length>0){
      x.push(begaignement)
    }
    if(albinos.length>0){
      x.push(albinos)
    }
    if(autres.length>0){
      x.push(autres)
    }
  } else {
    x.push("1#Aucun handicap")
    
  }
  let hand=""
  if(x.length==1){
    hand=x[0]
  }
  else if(x.length>1){
    hand=x[0]
  for (let index = 1; index < x.length; index++) {
    hand=hand+"-"+x[index]
    
  }

  }


  let doc=""
  if(selectedItems2.length==1){
    doc=selectedItems2[0]
  }
  else if(selectedItems2.length>1){
    doc=selectedItems2[0]
  for (let index = 1; index < selectedItems2.length; index++) {
    doc=doc+"-"+selectedItems2[index]
    
  }

  }

  let maladies=""
  if(selectedItems2M.length==1){
    maladies=selectedItems2M[0]
  }
  else if(selectedItems2M.length>1){
    maladies=selectedItems2M[0]
  for (let index = 1; index < selectedItems2M.length; index++) {
    maladies=maladies+"-"+selectedItems2M[index]
    
  }

  if(autreMaladie.length>0){
    maladies=maladies+"-13#"+autreMaladie
  }

  }

  console.log("======================> MAladies ",maladies)
  
  let exist:any=[]
  const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
 
  if(exist.length>0){
   
   // console.log("section3_2 existante",exist[0].handicap)
    setSave(true)
    setBinaryData(exist[0].photo)
 
    realm.write(() => {
      exist[0].photo = auth?.photo;
      exist[0].typeDocIdentite=typeDoc,
      exist[0].referenceDocIdentite=referenceDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
      exist[0].etatMatrimonial=etatMatrimonial,
      exist[0].lienParenteAvecChefMenage=lienParenteAvecChefMenage,
      exist[0].repondant=repondant,
      exist[0].statut=statut,
      exist[0].paysOrigineRefugie=pays,
      exist[0].regionProvenance=regionProvenance,
      exist[0].provinceProvenance=provinceProvenance,
      exist[0].communeProvenance=communeProvenance,
      exist[0].localiteProvenance=localiteProvenance,
      exist[0].autreCategorieProfessionnelle=autreCategorieProfessionnelle,
      exist[0].maladieChronique=maladieChronique,
      exist[0].dateDoc=day+'-'+month+'-'+year,
      exist[0].lieuDoc=lieuDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase()
     // exist[0].numeroWuri=numeroWuri,
     // exist[0].rid=numeroJustufcatifWuri,
      exist[0].statutPereBiologique=statutPereBiologique,
      exist[0].statutMereBiologique=statutMereBiologique,
      exist[0].numeroOrdreResponsable=numeroOrdreResponsable,
      exist[0].numeroOrdreMere=numeroOrdreMere,
      exist[0].frequenteAnneeEnCours=frequenteAnneeEnCours,
      exist[0].plusHauteClasseAchevee=plusHauteClasseAchevee,
      exist[0].categorieSocioPro=categorieSocioPro,
      exist[0].handicap=hand,
      exist[0].listeDocIdentite=doc,
      exist[0].terrain=terrain,
      exist[0].lire=lire,
      exist[0].travail=travail,
      exist[0].listeMaladieChronique=maladies,
      exist[0].brancheActivite=brancheActivite,
      exist[0].serviceOuProduitEmployeur=serviceOuProduitEmployeur,
      exist[0].justificationActCnib=justification
})




  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section3_2', {
           typeDocIdentite:typeDoc,
            referenceDocIdentite:referenceDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
            etatMatrimonial:etatMatrimonial,
            lienParenteAvecChefMenage:lienParenteAvecChefMenage,
            repondant:repondant,
            listeDocIdentite:doc,
            statut:statut,
            maladieChronique:maladieChronique,
            dateDoc:day+'-'+month+'-'+year,
            lieuDoc:lieuDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
           // numeroWuri:numeroWuri,
           // rid:numeroJustufcatifWuri,
            statutPereBiologique:statutPereBiologique,
            statutMereBiologique:statutMereBiologique,
            numeroOrdreResponsable:numeroOrdreResponsable,
            numeroOrdreMere:numeroOrdreMere,
            frequenteAnneeEnCours:frequenteAnneeEnCours,
            plusHauteClasseAchevee:plusHauteClasseAchevee,
            categorieSocioPro:categorieSocioPro,
            handicap:hand,
            numeroMenage:auth?.menageCourant.code,
            photo:auth?.photo,
            numeroOrdre:auth?.numeroOdreCourant.toString(),
            terrain:terrain,
            lire:lire,
            travail:travail,
            paysOrigineRefugie:pays,
            regionProvenance:regionProvenance,
            provinceProvenance:provinceProvenance,
            communeProvenance:communeProvenance,
            localiteProvenance:localiteProvenance,
            autreCategorieProfessionnelle:autreCategorieProfessionnelle,
            listeMaladieChronique:maladies,
            brancheActivite:brancheActivite,
            serviceOuProduitEmployeur:serviceOuProduitEmployeur,
            justificationActCnib:justification
  
       
      })
      ; 
    })
   

  }
  realm.close()
  //auth?.numeroOrdreEdit(auth?.numeroOrdre+1)
 
 // navigation.navigate('Liste des membres')
 customAlert("Sauvegarde effectuée")

}
else{
  console.log("Erreur liée à la date")
}
  
  
  }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>







<TouchableOpacity
style={
  (checkedH.length==0||
    checkedChronique.length==0||
    (typeDoc=="1#CNIB"  && referenceDoc.length<7)||
    (typeDoc=="2#Passeport"  && referenceDoc.length<7)||

    (selectedItems2.includes("1#CNIB") && act=="2#Non" && justification.length==0)||
    (handicap && (visuel+moteur+albinos+mental+auditif+autrePreciser+nanisme+begaignement).length==0)||
    (maladieChronique=="1#Oui" && selectedItems2M.length==0)||
    (selectedCode(statut)==="3" && pays.length==0)||
    provenanceInvalid||
    otherProfessionalInvalid||
    (Number(auth?.ageContext)>=15 && selectedItems2.length==0)||
    (ref && typeDoc.length==0)|| 
    (Number(auth?.numeroOdreCourant)==1 && terrain.length==0) ||
    (affAutre && typeDocPre?.length==0)||
    (Number(auth?.ageContext)>=15 && travail.length==0)||
    (ref && (referenceDoc.length==0|| month.length==0||year.length==0||day.length==0||lieuDoc.length==0))||
    (Number(auth?.ageContext)>=12  && etatMatrimonial.length==0)||
    lienParenteAvecChefMenage.length==0||
    statut.length==0||
    (Number(auth?.numeroOdreCourant)==1 && terrain.length==0) ||
    (travail=="1#Oui-salarié" && categorieSocioPro.length==0 )||
    (travail=="1#Oui-salarié" && serviceOuProduitEmployeur.length==0 )||

    (travail=="2#Oui-non salarié" && categorieSocioPro.length==0)||
    (travail=="3#Non" && categorieSocioPro.length==0)||
    (categorieSocioPro.length>0 && (brancheActivite.length==0 && serviceOuProduitEmployeur.length==0 && travail!="3#Non"))||
    (Number(auth?.ageContext)<=17 &&(statutPereBiologique.length==0||statutMereBiologique.length==0))||
    (Number(auth?.ageContext)>=3 && (frequenteAnneeEnCours.length==0||plusHauteClasseAchevee.length==0||lire.length==0))||
    (statutMereBiologique=="1#Vivante dans le ménage" && Number(auth?.ageContext)<=17 && numeroOrdreMere.length==0)||
    (statutMereBiologique!=="1#Vivante dans le ménage" && Number(auth?.ageContext)<=17 && numeroOrdreResponsable.length==0) ||
    (affAutre && typeDocPre?.length==0)||
    (auth?.numeroOdreCourant!="1" && Number(auth?.ageContext)>=10 && repondant.length==0))?{
backgroundColor:'#b22222',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,

}:{backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,}}
disabled={
    checkedH.length==0||
    checkedChronique.length==0||
    (selectedItems2.includes("1#CNIB") && act=="2#Non" && justification.length==0)||
    (typeDoc=="1#CNIB"  && referenceDoc.length<7)||
    (typeDoc=="2#Passeport"  && referenceDoc.length<7)||
    (handicap && (visuel+moteur+albinos+mental+auditif+autrePreciser+nanisme+begaignement).length==0)||
    (maladieChronique=="1#Oui" && selectedItems2M.length==0)||
    (Number(auth?.ageContext)>=15 && selectedItems2.length==0)||

    (selectedCode(statut)==="3" && pays.length==0)||
    provenanceInvalid||
    otherProfessionalInvalid||
   
    (Number(auth?.numeroOdreCourant)==1 && terrain.length==0) ||
    (ref && typeDoc.length==0)||
    (affAutre && typeDocPre?.length==0)||
    (Number(auth?.ageContext)>=15 && travail.length==0) ||
    (ref && (referenceDoc.length==0|| month.length==0||year.length==0||day.length==0||lieuDoc.length==0))||
    (Number(auth?.ageContext)>=12  && etatMatrimonial.length==0)||
    lienParenteAvecChefMenage.length==0||
    statut.length==0||
    (travail=="1#Oui-salarié" && serviceOuProduitEmployeur.length==0 )||

    (travail=="1#Oui-salarié" && categorieSocioPro.length==0 )||
    (travail=="2#Oui-non salarié" && categorieSocioPro.length==0 )||
    (travail=="3#Non" && categorieSocioPro.length==0)||
    (categorieSocioPro.length>0 && (brancheActivite.length==0 && serviceOuProduitEmployeur.length==0 && travail!="3#Non"))||
    (Number(auth?.ageContext)<=17 &&(statutPereBiologique.length==0||statutMereBiologique.length==0))||
    (Number(auth?.ageContext)>=3 && (frequenteAnneeEnCours.length==0||plusHauteClasseAchevee.length==0 || lire.length==0))||
   
    (statutMereBiologique=="1#Vivante dans le ménage" && Number(auth?.ageContext)<=17 && numeroOrdreMere.length==0)||
    (Number(auth?.ageContext)<=17 && statutMereBiologique!=="1#Vivante dans le ménage" && numeroOrdreResponsable.length==0 ) ||
    (affAutre && typeDocPre?.length==0)||
    (auth?.numeroOdreCourant!=="1" && Number(auth?.ageContext)>=10 && repondant.length==0)
  }

onPress={async ()=>{
  setChargement(true)
if(await valideDate(day, month, year)){

  let x=[]
  if (handicap) {
    if(visuel.length>0){
      x.push(visuel)
    }
    if(mental.length>0){
      x.push(mental)
    }
    if(auditif.length>0){
      x.push(auditif)
    }
    if(moteur.length>0){
      x.push(moteur)
    }
    if(albinos.length>0){
      x.push(albinos)
    }
    if(nanisme.length>0){
      x.push(nanisme)
    }
    if(begaignement.length>0){
      x.push(begaignement)
    }
    if(autres.length>0){
      x.push(autres)
    }
  } else {
    x.push("1#Aucun handicap")
    
  }
  let hand=""
  if(x.length==1){
    hand=x[0]
  }
  else if(x.length>1){
    hand=x[0]
  for (let index = 1; index < x.length; index++) {
    hand=hand+"-"+x[index]
    
  }

  }

  let doc=""
  if(selectedItems2.length==1){
    doc=selectedItems2[0]
  }
  else if(selectedItems2.length>1){
    doc=selectedItems2[0]
  for (let index = 1; index < selectedItems2.length; index++) {
    doc=doc+"-"+selectedItems2[index]
    
  }

  }

  let maladies=""
  if(selectedItems2M.length==1){
    maladies=selectedItems2M[0]
  }
  else if(selectedItems2M.length>1){
    maladies=selectedItems2M[0]
  for (let index = 1; index < selectedItems2M.length; index++) {
    maladies=maladies+"-"+selectedItems2M[index]
    
  }

  if(autreMaladie.length>0){
    maladies=maladies+"-13#"+autreMaladie
  }

  }

  console.log("======================> MAladies ",maladies)
  
  let exist:any=[]
  const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
 
  if(exist.length>0){
   
    //console.log("section3_2 existante",exist[0].handicap)
    setSave(true)
    setBinaryData(exist[0].photo)
 
    realm.write(() => {
      exist[0].photo = auth?.photo;
      exist[0].typeDocIdentite=typeDoc,
      exist[0].listeDocIdentite=doc,
      exist[0].listeMaladieChronique=maladies,
      exist[0].referenceDocIdentite=referenceDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
      exist[0].etatMatrimonial=etatMatrimonial,
      exist[0].lienParenteAvecChefMenage=lienParenteAvecChefMenage,
      exist[0].repondant=repondant,
      exist[0].statut=statut,
      exist[0].paysOrigineRefugie=pays,
      exist[0].regionProvenance=regionProvenance,
      exist[0].provinceProvenance=provinceProvenance,
      exist[0].communeProvenance=communeProvenance,
      exist[0].localiteProvenance=localiteProvenance,
      exist[0].autreCategorieProfessionnelle=autreCategorieProfessionnelle,
      exist[0].maladieChronique=maladieChronique,
      exist[0].dateDoc=day+'-'+month+'-'+year,
      exist[0].lieuDoc=lieuDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase()
     // exist[0].numeroWuri=numeroWuri,
     // exist[0].rid=numeroJustufcatifWuri,
      exist[0].statutPereBiologique=statutPereBiologique,
      exist[0].statutMereBiologique=statutMereBiologique,
      exist[0].numeroOrdreResponsable=numeroOrdreResponsable,
      exist[0].numeroOrdreMere=numeroOrdreMere,
      exist[0].frequenteAnneeEnCours=frequenteAnneeEnCours,
      exist[0].plusHauteClasseAchevee=plusHauteClasseAchevee,
      exist[0].categorieSocioPro=categorieSocioPro,
      exist[0].handicap=hand,
      exist[0].terrain=terrain,
      exist[0].lire=lire,
      exist[0].travail=travail,
      exist[0].brancheActivite=brancheActivite,
      exist[0].serviceOuProduitEmployeur=serviceOuProduitEmployeur,
      exist[0].justificationActCnib=justification
})




  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section3_2', {
           typeDocIdentite:typeDoc,
            referenceDocIdentite:referenceDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
            etatMatrimonial:etatMatrimonial,
            lienParenteAvecChefMenage:lienParenteAvecChefMenage,
            repondant:repondant,
            listeDocIdentite:doc,
            listeMaladieChronique:maladies,
            statut:statut,
            dateDoc:day+'-'+month+'-'+year,
            lieuDoc:lieuDoc?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
            //numeroWuri:numeroWuri,
          //  rid:numeroJustufcatifWuri,
            maladieChronique:maladieChronique,
            statutPereBiologique:statutPereBiologique,
            statutMereBiologique:statutMereBiologique,
            numeroOrdreResponsable:numeroOrdreResponsable,
            numeroOrdreMere:numeroOrdreMere,
            frequenteAnneeEnCours:frequenteAnneeEnCours,
            plusHauteClasseAchevee:plusHauteClasseAchevee,
            categorieSocioPro:categorieSocioPro,
            handicap:hand,
            numeroMenage:auth?.menageCourant.code,
            photo:auth?.photo,
            numeroOrdre:auth?.numeroOdreCourant.toString(),
            terrain:terrain,
            lire:lire,
            travail:travail,
            brancheActivite:brancheActivite,
            paysOrigineRefugie:pays,
            regionProvenance:regionProvenance,
            provinceProvenance:provinceProvenance,
            communeProvenance:communeProvenance,
            localiteProvenance:localiteProvenance,
            autreCategorieProfessionnelle:autreCategorieProfessionnelle,
            serviceOuProduitEmployeur:serviceOuProduitEmployeur,
            justificationActCnib:justification
  
       
      })
      ; 
    })
    

  }
  auth?.photoEdit("")
  console.log("Numero orde current ===> ",auth?.numeroOdreCourant)
  if(Number(auth?.numeroOdreCourant)==1){
   
      await AsyncStorage.setItem("STATUTcm",etatMatrimonial)
      console.log("Etat cm dans storage===> ",etatMatrimonial)

   
  }
  realm.close()
  //auth?.numeroOrdreEdit(auth?.numeroOrdre+1)
 console.log("Liste des documents ID====> ",doc)
 await AsyncStorage.setItem("wuri","")

  navigation.navigate('Liste des membres')

}
else{
  console.log("Erreur liée à la date")
}
  
  setChargement(false)
  }}>
<AntDesign style={{paddingLeft:30}} color="white" name="caretright" size={30} />

</TouchableOpacity>

</View>



     
</View>
      </ScrollView>
      
      
    );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    ...QUESTIONNAIRE_STYLES.screen,
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6FB',
    ...QUESTIONNAIRE_STYLES.screen,
  },
  select:{
    ...QUESTIONNAIRE_STYLES.field,
    borderWidth:1.5,
    borderRadius:10,
    borderColor:'#DDE3F0',
    backgroundColor:'#FFFFFF',
    width:'90%',
    marginTop:4,
    marginBottom:12,
    elevation:2,
    shadowColor:'rgba(27,79,216,0.12)',
    shadowOffset:{width:0,height:2},
    shadowOpacity:1,
    shadowRadius:4,
    ...QUESTIONNAIRE_STYLES.field,
  },
  tInput:{ 
    ...QUESTIONNAIRE_STYLES.input,
    width:'90%',
    height:52,
    marginTop:4,
    marginBottom:12,
    borderWidth:1.5,
    borderRadius:10,
    borderColor:'#DDE3F0',
    backgroundColor:'#FFFFFF',
    paddingHorizontal:14,
    color:'#0F172A',
    fontFamily:fonts.Regular,
    fontSize:15,
    elevation:2,
    shadowColor:'rgba(27,79,216,0.12)',
    shadowOffset:{width:0,height:2},
    shadowOpacity:1,
    shadowRadius:4,
    ...QUESTIONNAIRE_STYLES.input,
  },
  tText:{
    ...QUESTIONNAIRE_STYLES.question,
    color:'#0F172A',
    textAlign:'left',
    fontFamily:fonts.SemiBold,
    fontSize:14,
    marginBottom:6,
    marginTop:10,
    lineHeight:20,
    ...QUESTIONNAIRE_STYLES.question,
  },
   
  selectT:{
    fontSize:15,
    fontFamily:fonts.Medium,
    color:'#0F172A',
  },
  drop:{
    color:'#475569',
    fontSize:14,
    fontFamily:fonts.Regular,
    width:'90%',
  },

    label: {
      margin: 8,
    },
    datePicker: {
      width: 200,
      marginTop: 20,
      marginBottom: 20,
    },
    preview: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
      },
      capture: {
        flex: 0,
        backgroundColor: '#fff',
        borderRadius: 5,
        padding: 15,
        paddingHorizontal: 20,
        alignSelf: 'center',
        margin: 20,
      },
    
      checkbox: {
        alignSelf: 'center',color:'#0000ff',backgroundColor:'black'

      },
      label3: {
    color:'#0F172A',
    fontFamily:fonts.SemiBold,
    fontSize:14,
    marginLeft:6,
  },
      input: {
        width: '30%',
        height: 40,
        borderWidth: 2,
        borderColor: '#0000ff',
        borderRadius: 4,
        paddingLeft: 10,color:'black'
      },
      checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginRight: 10,
  },
      container2: {
    
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width:'90%',
        paddingBottom:10
      },
      title: {

        textAlign: 'left',
    
        fontSize: 20,
    
        fontWeight: 'bold',
    
      },
    
      datePickerStyle: {
    
        width: 230,
    
      },
    
      text: {
    
        textAlign: 'left',
    
        width: 230,
    
        fontSize: 16,
    
        color : "#000"
    
      },
  radioRow: {
    flexDirection: 'row',
    width: '90%',
    marginTop: 8,
    marginBottom: 15,
    gap: 10,
  },
  radioBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#DDE3F0',
    backgroundColor: '#FFFFFF',
    flex: 1,
    justifyContent: 'center',
  },
  radioBtnSelected: {
    borderColor: '#1B4FD8',
    backgroundColor: '#E8EEFB',
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#DDE3F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioCircleSelected: {
    borderColor: '#1B4FD8',
  },
  radioCircleInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1B4FD8',
  },
  radioBtnText: {
    fontFamily: fonts.SemiBold,
    fontSize: 14,
    color: '#0F172A',
  },
  radioBtnTextSelected: {
    color: '#1B4FD8',
  },
});
//make this component available to the app
export default Section3_2;
