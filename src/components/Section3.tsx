//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Button, Alert, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { CheckBox, Input } from 'react-native-elements';
import { RadioButton } from 'react-native-paper';// create a component
import { SelectList } from 'react-native-dropdown-select-list';
import useAuth from '../utilities/hook/useAuth';
import { fonts } from '../fonts';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
import SectionIntro from './ui/SectionIntro';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dialog from "react-native-dialog";
import QRCodeScanner from 'react-native-qrcode-scanner';
import { RNCamera } from 'react-native-camera';
import { getRealmKey2 } from '../utilities/utilities';
import ReactNativeOCR from './ReactOCR';
import ReactNativeOCRRID from './ReactOCRrid';
import { useInactivity } from '../../Session';
import {hasHeadSpouseRelationshipSexConflict} from '../utilities/householdMembers';
import Realm from 'realm';


const dataSexe=[
  { key: '1#Masculin', value: 'Masculin' },
  { key: '2#Feminin', value: 'Feminin' }
  
]

const dataVieContinue=[
  { key: '1#Oui', value: 'Oui' },
  { key: '2#Non', value: 'Non' }
  
]
const dataIntentionRester=[
  { key: '1#Oui', value: 'Oui' },
  { key: '2#Non', value: 'Non' }
  
]
const regexTel=/(20|24|25|01|04|99|02|03|50|51|52|53|60|61|62|63|70|71|72|73|05|06|07|54|55|44|56|57|64|65|66|67|74|75|76|77|58|68|69|78|79)([0-9]{6})/

const dataPresent=[
  { key: '1#Présent vu', value: 'Présent vu' },
  { key: '2#Présent non vu', value: 'Présent non vu' },
  { key: '3#Absent', value: 'Absent' }
 
]
Icon.loadFont();
const Section3 = ({navigation}) => {
      const resetTimer = useInactivity();

  const auth = useAuth();
const estNumerique=(chaine:any)=> {
    return /^\d+$/.test(chaine);
  }


  const estValide=(chaine:any)=> {
    return chaine.match(regexTel);
  }


  const bisextile=(Year:any)=>{
   
      return (((Year & 3) == 0) && ((Year % 100 != 0) || (Year % 400 == 0)));
     
  }

  const calculAge=(annee:any,mois:any,jour:any)=>{
   if( mois=="99" || jour=="99"){
       mois="12"
       jour="31"
   }

      const dateNaissance:any = new Date(annee+'-'+mois+'-'+jour);
      const dateActuelle:any = new Date();
      const ageMs = dateActuelle - dateNaissance;

      const ageAnnees:any = ageMs / (1000 * 60 * 60 * 24 * 365.25);
     // console.log("ageeeee ",ageAnnees)

      const nbMois=(ageAnnees*12)
      const moisAroudi=Math.floor(nbMois)
      const ageAnnees2:any =ageAnnees

      //const moisAroudi=Math.round(Number(nbMois))
     // console.log("Le nombre de mois ",moisAroudi)
      if(ageAnnees<0 ){
        customAlert("Erreur liée à la date de naissance","Date suppérieure à la date du jour, veuillez corriger")
        setYear("")
      }

    
     // console.log("la concat ",ageAnnees2.toString()+'-'+moisAroudi)
      return ageAnnees2.toString()+'-'+moisAroudi


  }

 const verifiDate=(datet)=>{
  let datNow=new Date()
  let anEnCour=datNow.toISOString().split("-")[0]
   if(datet=="0000" ){
    setYear('')
  }
  else if(Number(datet)<1900){
    customAlert("Erreur liée à la date de naissance","La date naissance ne doit pas ètre anterieure à 1900")

    setYear('1900')
  }
  else if(Number(datet)>Number(anEnCour)){

   
    customAlert("Erreur liée à l'année de naissance","L'année  doit pas depasser l'année en cours")

    setYear('')
   


  }

  else if(Number(numeroOrdre)==1 && (Number(calculAge(datet,month,day).split('-')[0].split('.')[0])<18)){
    setCm(true)

  }
 }

  const verifMois=(mois)=>{
    if(mois!="99" && Number(mois)>12){

      customAlert("Erreur liée à la date de naissance","Le mois n'est pas correct !")
     setMonth('')


    }
    else if(mois=="99"){
      setMonth("99")
    }

    else if(mois=="00"){
      setMonth('')
    }
  }

  const verifJour=(jour)=>{
    if(jour!="99" && Number(jour)>31){

      customAlert("Erreur liée à la date de naissance","Le jour n'est pas correct !")
     setDay('')


    }
    else if(jour=="99"){
      setDay("99")
    }
        else if(jour=="00"){
      setDay('')
    }
  }

  const valideDate=(jour:any,mois:any,annee:any)=>{
    let verif=true
    if(jour!=='99' && mois!=='99'){
      let birthday= new Date(annee+'-'+mois+'-'+jour)
      var ageDifMs = Date.now() - birthday.getTime();
     if(ageDifMs<0){
      customAlert("Erreur liée à la date de naissance","La date de naissance est suppérieur à la date du jour !")
      verif= false
  
     }
    
    }
   
  
    if(mois=="04"||mois=="06"||mois=="09"||mois=="11"){
      if(jour!="99" && Number(jour)>30){
        customAlert("Erreur liée à la date de naissance","Incoherence entre le jour et le mois")
       verif= false
      }
     
    }

    if(mois!="04"&& mois!="06" && mois!="09" && mois!="11" && mois!="02"){
      if(jour!="99" && Number(jour)>31){
        customAlert("Erreur liée à la date de naissance","Incoherence entre le jour et le mois")
       verif= false
      }
     
    }
     if(mois=="02" && jour!="99"){
       if(bisextile(Number(annee)) && Number(jour)>29){
         customAlert("Erreur liée à la date de naissance","Jour incorrect ,il s'agit d'une année bisextile !")
         verif= false
       }
       else if(!bisextile(Number(annee)) && Number(jour)>28){
        customAlert("Erreur liée à la date de naissance","Jour incorrect !")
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

  const getWuri=async ()=>{
    let ag:any=  await AsyncStorage.getItem('wuri')
    if(!ag || ag==""){
      setNumeroWuri("")

    }else{
      setNumeroWuri(ag)

    }
  }


    function getValueAfterColon(text) {
    const match = text.match(/:\s*(.+)/s);
    return match ? match[1].trim() : null;
  }

  const handleScanJustificatif = async (event: any) => {
    console.log("Lancement")
    const scanTimeout = setTimeout(() => {
      customAlert("Échec du scannage", "Le scannage a pris trop de temps. Voulez-vous réessayer ?", [
        {
          text: "Annuler",
          onPress: () => console.log("Annulation du scannage"),
          style: "cancel"
        },
        {
          text: "Réessayer",
          onPress: () => handleScanJustificatif(event)
        }
      ]);
    }, 15000); // Délai de 5 secondes avant de déclencher l'erreur

    try {
      const scannedData = event.data;
      console.log('QR Code data', scannedData);

      if (scannedData) {
        clearTimeout(scanTimeout); // Annule le délai si le scan est réussi

        setWuriJustificatifArray([scannedData]);
        console.log("Les infos de justificatif  wuri======> ", wuriJustificatiArray);

        setNumeroJustificatifWuri(getValueAfterColon(scannedData));
        await AsyncStorage.setItem("wurijustificatif", getValueAfterColon(scannedData));
        customAlert("RID: ",getValueAfterColon(scannedData))

      } else {
        throw new Error("Invalid data format");
      }
    } catch (error) {
      clearTimeout(scanTimeout);
      customAlert("Échec de scannage", "Données invalides. Veuillez réessayer.");
    }
  };


  const handleScan = async (event: any) => {
    console.log("Lancement")
    const scanTimeout = setTimeout(() => {
      customAlert("Échec du scannage", "Le scannage a pris trop de temps. Voulez-vous réessayer ?", [
        {
          text: "Annuler",
          onPress: () => console.log("Annulation du scannage"),
          style: "cancel"
        },
        { 
          text: "Réessayer", 
          onPress: () => handleScan(event) 
        }
      ]);
    }, 15000); // Délai de 15 secondes avant de déclencher l'erreur
  
    try {
      const scannedData = JSON.parse(event.data);
      console.log('QR Code data', scannedData);
  
      if (scannedData && scannedData.surName && scannedData.firstName && scannedData.dateOfBirth && scannedData.gender && scannedData.UIN) {
        clearTimeout(scanTimeout); // Annule le délai si le scan est réussi
  
        setWuriArray([scannedData]);
        console.log("Les infos wuri======> ", wuriArray);
  
        setNom(scannedData.surName);
        setPrenom(scannedData.firstName);
  
        const [day, month, year] = scannedData.dateOfBirth.split("/");
        setDay(day);
        setMonth(month);
        setYear(year);
  
        await AsyncStorage.setItem("wuri", scannedData.UIN);
        setNumeroWuri(scannedData.UIN);
  
        const matchedSexe = dataSexe.find(el => el.key.split("#")[1] === scannedData.gender);
        if (matchedSexe) {
          setDefaultSexe(matchedSexe);
        }
  
      } else {
        throw new Error("Invalid data format");
      }
    } catch (error) {
      clearTimeout(scanTimeout);
      customAlert("Échec de scannage", "Données invalides. Veuillez réessayer.");
    }
  };

  /*const handleScan = async (event:any) => {
    console.log('QR Code data',JSON.parse(event.data) );
    if(event.data){
      setWuriArray([JSON.parse(event.data)])
      console.log("Les infos wuri======> ",wuriArray)
      if(JSON.parse(event.data)["surName"].length>0 && JSON.parse(event.data)["firstName"].length>0 && JSON.parse(event.data)["dateOfBirth"].length>0 && JSON.parse(event.data)["gender"].length>0 && JSON.parse(event.data)["UIN"].length>0){
        setNom(JSON.parse(event.data)["surName"])
        setPrenom(JSON.parse(event.data)["firstName"])
  
        setDay(JSON.parse(event.data)["dateOfBirth"].split("/")[0])
        setMonth(JSON.parse(event.data)["dateOfBirth"].split("/")[1])
        setYear(JSON.parse(event.data)["dateOfBirth"].split("/")[2])
        await AsyncStorage.setItem("wuri",JSON.parse(event.data)["UIN"])
        setNumeroWuri(JSON.parse(event.data)["UIN"])
  
  
       
        let x9=dataSexe.filter(function(el){
          return el.key.split("#")[1]==JSON.parse(event.data)["gender"]
        })
        setDefaultSexe(x9[0])
      }
       

    }else{
      customAlert("Echec de scannage","Veuillez reesssayer")
    }
  };
*/
  
  const [nom, setNom] = useState('');

  const [nomToucher, setNomT] = useState(false);
  const [tToucher, setT] = useState(false);
  const [tToucherRessource, setTRessource] = useState(false);

  const [focusMonth, setFocusMonth] = useState(false);
  


  const [focusDay, setFocusDay] = useState(false);
  const [agence, setAgence] = useState('ISSP');

  const [focusDate, setFocusDate] = useState(false);
  const [intentionRester, setIntentionRester] = useState('');
  const [vieContinue, setVieContinue] = useState('');
  const [prenomToucher, setPrenomT] = useState(false);
  const [cm, setCm] = useState(false);

  const [prenom, setPrenom] = useState('');
  const [surnom, setSurnom] = useState('');
  const [presence, setPresence] = useState('');
  const [telephone, setTelephone] = useState('');
  const [telephoneRessource, setTelephoneRessource] = useState('');

  const [sexe, setSexe] = useState('');
  const [defaultSexe, setDefaultSexe] = useState({key:'',value:''});
  const [defaultPresent, setDefaultPresent] = useState({key:'',value:''});
  const [defaultViecontinue, setDefaultVieContinue] = useState({key:'',value:''});

  const [chargement, setChargement] = useState(false);

  const [defaultIntentionRester, setDefaultIntentionRester] = useState({key:'',value:''});
  const [numeroOrdre, setNumeroOrdre] = useState('');

    const [numeroWuri, setNumeroWuri] = useState("");
  const [wuriJustificatiArray, setWuriJustificatifArray] = useState<[]>([]);
  const [numeroJustufcatifWuri, setNumeroJustificatifWuri] = useState("");
  const [checked3, setChecked3] = React.useState('');
  const [possederJustificatifWuri, setPossederJustificatifWuri] = useState('');
  const [ocrIU, setOcrIU] = useState(false);
  const [qrcodeIU, setQrcodeIU] = useState(false);

  const [ocrRID, setOcrRID] = useState(false);
  const [qrcodeRID, setQrcodeRID] = useState(false);
    const [wuriArray, setWuriArray] = useState<[]>([]);
  const [checked2, setChecked2] = React.useState('');
  const [possedeWuri, setPossedeWuri] = useState('')

  const [dateNaissance, setDateNaissance] = useState(" ");
  const [acteNaissance, setActNaissance] = useState('');
  const [numeroExist, setNumeroExist] = useState(false);
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [dernier, setDernier] = useState(false)

  const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const [chef, setChef] = useState(false)
  const [age, setAge] = useState('0')
  
  const [ageEnMois, setAgeEnMois] = useState('0')

 
  const [permis, setPermis] = useState('')

  const [checked, setChecked] = React.useState('');
  const [checkedPermis, setCheckedPermis] = React.useState('');

  const conflictsWithStoredCoupleSex = async (candidateSex:any): Promise<boolean> => {
    const key:any = await getRealmKey2();
    const realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
    try {
      const householdId = String(auth?.menageCourant?.code ?? '');
      const currentOrder = String(numeroOrdre || auth?.numeroOdreCourant || '');
      const part1 = Array.from(realm.objects<any>('section3_1')
        .filtered('numeroMenage == $0', householdId));
      const part2 = Array.from(realm.objects<any>('section3_2')
        .filtered('numeroMenage == $0', householdId));

      if (currentOrder === '1') {
        return part2
          .filter(member => String(member.lienParenteAvecChefMenage || '').startsWith('2#'))
          .some(spouse => {
            const spousePart1 = part1.find(member =>
              String(member.numeroOrdre) === String(spouse.numeroOrdre),
            );
            return hasHeadSpouseRelationshipSexConflict(
              candidateSex,
              spousePart1?.sexe,
              spouse.lienParenteAvecChefMenage,
            );
          });
      }

      const head = part1.find(member => String(member.numeroOrdre) === '1');
      const currentDetails = part2.find(member =>
        String(member.numeroOrdre) === currentOrder,
      );
      return hasHeadSpouseRelationshipSexConflict(
        head?.sexe,
        candidateSex,
        currentDetails?.lienParenteAvecChefMenage,
      );
    } finally {
      realm.close();
    }
  };


  const getAgence=async ()=>{
    let ag:any=  await AsyncStorage.getItem('agence')
    setAgence(ag)
  }


  const actSet=async (value:any)=>{
    await AsyncStorage.setItem("actNaissance",value)

  
  }

 const getData=async ()=>{
  const key :any=await getRealmKey2()
    if (auth?.numeroOdreCourant?.length==0) {


      let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
      let exist:any=[]
      exist=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  
     // console.log("ExistNumeroOrdre",exist)
      if (exist?.length>0) {
        let section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${Number(exist[0].numero)}'`)
      // console.log("Resultat lenth ",section3_2.length)
        if(section3_2?.length==0){
          setNumeroOrdre((Number(exist[0].numero)).toString())
          if(Number(exist[0].numero)==1){
           
            setNom(auth?.menageCourant['nomRepondant'] || '')
            setPrenom(auth?.menageCourant['prenomRepondant'] || '')
            setSurnom(auth?.menageCourant['surnomRepondant'] || '')
            setTelephone(auth?.menageCourant['telRepondant'] || '')
          }
        }else{
          setNumeroOrdre((Number(exist[0].numero)+1).toString())
         

        }
        setNumeroExist(true)
      
      }
      else{
        setNumeroOrdre('1')
        setNom(auth?.menageCourant['nomRepondant'] || '')
        setPrenom(auth?.menageCourant['prenomRepondant'] || '')
        setSurnom(auth?.menageCourant['surnomRepondant'] || '')
        setTelephone(auth?.menageCourant['telRepondant'] || '')

        setChef(true)

        setNumeroExist(false)

  
  
      }
      realm.close()
  
      
    } else {
      setNumeroOrdre(auth?.numeroOdreCourant)

      let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
      let section3_1:any= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`)
     // console.log("membre existant <========> ",section3_1[0])

     if(section3_1.length>0){
      setNom(section3_1[0]?.nom)
      setAgeEnMois(section3_1[0]?.ageEnMois)
      setPrenom(section3_1[0]?.prenom)
      let x9=dataSexe.filter(function(el){
       return el.key==section3_1[0]?.sexe
     })
 
     
     //console.log("x1",x1[0])
     setDefaultSexe(x9[0])
      
     let x=dataPresent.filter(function(el){
       return el.key==section3_1[0].presence
     })
     if (section3_1[0].acteNaissance=="1#Oui") {
       setChecked('first')
       setActNaissance("1#Oui")
      actSet("1#Oui")
 
     } else if(section3_1[0].acteNaissance=="2#Non") {
       setChecked('second')
       setActNaissance("2#Non")
       actSet("2#Non")
     }else{
       setChecked('')
       setActNaissance("")
       actSet(null)
     }
 
 
     if (section3_1[0].possedeWuri=="1#Oui") {
       setChecked2('first')
       setPossedeWuri("1#Oui")
     } else if(section3_1[0].possedeWuri=="2#Non") {
       setChecked2('second')
       setPossedeWuri("2#Non")
     }else{
       setChecked2('')
       setPossedeWuri("")
     }
     if (section3_1[0].possederJustificatifWuri=="1#Oui") {
       setChecked3('first')
       setPossederJustificatifWuri("1#Oui")
     } else if(section3_1[0].possederJustificatifWuri=="2#Non") {
       setChecked3('second')
       setPossederJustificatifWuri("2#Non")
     }else{
       setChecked3('')
       setPossederJustificatifWuri("")
     }
     
 
 
     if (section3_1[0].possedePermis=="1#Oui") {
       setCheckedPermis('first')
       setPermis("1#Oui")
     } else if(section3_1[0].possedePermis=="2#Non") {
       setCheckedPermis('second')
       setPermis("2#Non")
     }else{
       setCheckedPermis('')
       setPermis("")
     }
 
 
     setDefaultPresent(x[0])
 
 
     let v=dataVieContinue.filter(function(el){
       return el.key==section3_1[0].vieContinue
     })
 
     setDefaultVieContinue(v[0])
 
     let i=dataIntentionRester.filter(function(el){
       return el.key==section3_1[0].intentionRester
     })
 
     setDefaultIntentionRester(i[0])
 
 
     setTelephoneRessource(section3_1[0].telephoneRessource)
 
      setSurnom(section3_1[0].surnom)
      setTelephone(section3_1[0].telephone)
      setDateNaissance(section3_1[0].dateNaissance)
      setAge(section3_1[0].age)
      auth?.age(section3_1[0].age)
      setYear(section3_1[0].dateNaissance.split('-')[2])
      setMonth(section3_1[0].dateNaissance.split('-')[1])
      setDay(section3_1[0].dateNaissance.split('-')[0])
     // console.log("Intention rester :::: ",section3_1[0].intentionRester)
 

     }
     else{
      actSet(null)
     }
    
     
    realm.close()
      
    }
   
 }
  useEffect(()=>{
    console.log('')
    //console.log('current year',Number(new Date().toISOString().split('-')[0]))
  },[date,dateNaissance])


  useEffect(()=>{
   
    getAgence()
    //getWuri()
    navigation.setOptions({headerRight: () => (
      <View style={{flexDirection:'row'}}>

      {/*auth?.edition=="Oui"? (<View style={{marginRight:30}}>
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


  getData()

    //console.log("NumeroOrdreCourant ======>",auth?.numeroOdreCourant)
   
  },[])
    return (
      <ScrollView>
  <View style={styles.container}>
    <SectionIntro title="Identité du membre" subtitle="Identité, statut dans le ménage, provenance et filiation." icon="user" eyebrow="Membres · 1/2" />
   {chef?(<Text style={{fontFamily:fonts.Bold,textAlign:'center',color:'#dc143c',fontSize:20}}>Veuillez commencer par le chef de ménage</Text>):(null) }

  <Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q1. </Text> Numéro d'ordre dans le ménage *</Text>

<TextInput 

value={numeroOrdre}
  placeholder="Numéro d'ordre dans le ménage"
  editable={false}
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  onChangeText={(value)=>{
    if(Number(value)>99 ){
      customAlert('Le numero doit pas depassé 99')
    }
    
   
  }}
  
  />

<Text style={( vieContinue?.length==0)?[styles.tText,{marginTop:15,color:'red'}]:[styles.tText,{marginTop:15}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q1_1. </Text><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> vit-il/elle de manière continue dans le ménage depuis au moins 6 mois ? * </Text>

<SelectList
save={'key'}
  maxHeight={100}
  inputStyles={styles.selectT}
  dropdownTextStyles={styles.drop}
  setSelected={(value)=>{
    
    setVieContinue(value)
    if(value=="1#Oui"){
      setIntentionRester("")

    }
  }}
       boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       defaultOption={defaultViecontinue}
           placeholder={"Selectionner une réponse"}
            data={dataVieContinue}
      />   

   {vieContinue=="2#Non" ? (<View>
    <Text style={( intentionRester?.length==0)?[styles.tText,{marginTop:15,color:'red'}]:[styles.tText,{marginTop:15}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q1_2. </Text><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> a-t-il/elle l'intention de rester dans le ménage au moins 6 mois?* </Text>

<SelectList
save={'key'}
  maxHeight={100}
  dropdownTextStyles={styles.drop}
  inputStyles={styles.selectT}
  setSelected={(value)=>{
    
    setIntentionRester(value)
    if(value=="2#Non"){
      customAlert("Cette personne ne répond pas aux critères de membre du ménage,passer à la personne suivante")
      navigation.navigate("Liste des membres")
   }}}
       boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
       defaultOption={defaultIntentionRester}
           placeholder={"Selectionner une reponse"}
            data={dataIntentionRester}
      />
      </View>):(null)}  

   <Dialog.Container visible={cm} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description> 
       <Text style={{color:'red',fontFamily:fonts.Bold,fontSize:15}}>{prenom}</Text>  n'a que <Text style={{color:'red',fontFamily:fonts.Bold,fontSize:15}}>{Number(calculAge(year,month,day).split('-')[0].split('.')[0])} </Text> ans pour un chef de ménage , confirmez-vous cet âge ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setCm(false)
        customAlert("Donc veuillez revoir l'age ")
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setCm(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>



 {agence=="ISSP" ?(<View><Text style={( checked2?.length==0 )?[styles.tText,{marginTop:10,color:'red'}]:[styles.tText,{marginTop:10}]}>
<Text><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}> </Text> <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> possède t-il/elle un numéro wuri ? * </Text>
 </Text>
 <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:10,marginBottom:5}}>
   
<Text style={{marginLeft:3,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked2 === 'first' ? 'checked' : 'unchecked' }
        onPress={async () => {
          
          setChecked2('first')
          setPossedeWuri('1#Oui')
        }}
      />

      <Text style={{paddingLeft:10,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked2 === 'second' ? 'checked' : 'unchecked' }
        onPress={async () => {

          setChecked2('second')
          setPossedeWuri('2#Non')
          setWuriArray([])
          setNumeroWuri("")
          await AsyncStorage.setItem("wuri","")


        }}
      />
      </View></View>):(null)}
 

   {possedeWuri=="1#Oui" && wuriArray?.length==0 && numeroWuri?.length==0 ?(<View style={{ alignItems:'center',marginTop:80 }}>

        <View style={styles.buttonsRow}>
            
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]}
              onPress={()=>{
                setQrcodeIU(true)
                setOcrIU(false)
              }} >
                <Text style={[styles.btnText, styles.btnPrimaryText]}>SCAN-QRCODE</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]}
                onPress={()=>{
                setQrcodeIU(false)
                setOcrIU(true)
              }}  >
                <Text style={styles.btnText}>SCAN-OCR</Text>
              </TouchableOpacity>
            </View>

      { qrcodeIU?(<QRCodeScanner
        onRead={handleScan}
      
        reactivate={true}
        showMarker={true}
        cameraStyle={{margin:60}}
        markerStyle={{ borderColor: 'red', borderRadius: 5, }}
        flashMode={RNCamera.Constants.FlashMode.off}
        bottomContent={
          <Text style={{color:'white',fontFamily:fonts.Bold,fontSize:25,marginBottom:110,textAlign:'center'}}>Placez le QR code dans le cadre</Text>
        }
      
      />):(null)}

      {ocrIU?(<View style={{ flex: 1 }}>
      <ReactNativeOCR />
      </View>):(null)}


      </View>):(null)}


           {possedeWuri == "2#Non" ? (<View><Text style={(checked3?.length == 0) ? [styles.tText, { marginTop: 10, color: 'red' }] : [styles.tText, { marginTop: 10 }]}>
          <Text>
            <Text style={{ color: 'black', fontFamily: fonts.Bold, fontSize: 20 }}>
            </Text>
            <Text style={{ color: 'black', fontFamily: fonts.Black }}>{prenom}</Text> possède t-il/elle un justificatif wuri ? * </Text>

        </Text>
          <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'black', width: '90%', marginTop: 10, marginBottom: 15 }}>

            <Text style={{ marginLeft: 3, fontFamily: fonts.Bold, fontSize: 20, color: 'black' }}>Oui</Text>
            <RadioButton
              value="first"
              status={checked3 === 'first' ? 'checked' : 'unchecked'}
              onPress={async () => {

                setChecked3('first')
                setPossederJustificatifWuri('1#Oui')
              }}
            />

            <Text style={{ paddingLeft: 10, fontFamily: fonts.Bold, fontSize: 20, color: 'black' }}>Non</Text>
            <RadioButton
              value="second"

              status={checked3 === 'second' ? 'checked' : 'unchecked'}
              onPress={async () => {

                setChecked3('second');
                setPossederJustificatifWuri('2#Non');

              }}
            />
          </View></View>) : (
          null
        )}


        {possederJustificatifWuri == "1#Oui" && wuriJustificatiArray?.length == 0 && numeroJustufcatifWuri?.length == 0 ? (<View style={{ alignItems: 'center', marginTop: 80 }}>

           <View style={styles.buttonsRow}>
            
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]}
              onPress={()=>{
                setQrcodeRID(true)
                setOcrRID(false)
              }} >
                <Text style={[styles.btnText, styles.btnPrimaryText]}>SCAN-QRCODE</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]}
                onPress={()=>{
                setQrcodeRID(false)
                setOcrRID(true)
              }}  >
                <Text style={styles.btnText}>SCAN-OCR</Text>
              </TouchableOpacity>
            </View>

          {qrcodeRID? (<QRCodeScanner
            onRead={handleScanJustificatif}

            reactivate={true}
            showMarker={true}
            cameraStyle={{ margin: 60 }}
            markerStyle={{ borderColor: 'red', borderRadius: 5, }}
            flashMode={RNCamera.Constants.FlashMode.off}
            bottomContent={
              <Text style={{ color: 'white', fontFamily: fonts.Bold, fontSize: 25, marginBottom: 110, textAlign: 'center' }}>Placez le QR code dans le cadre</Text>
            }

          />):(null)}

          {ocrRID?(<View style={{ flex: 1 }}>
      <ReactNativeOCRRID />
      </View>):(null)}
        </View>) : (null)}


<Text style={( checked?.length==0 )?[styles.tText,{marginTop:10,color:'red'}]:[styles.tText,{marginTop:10}]}>
 
 <Text><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q8. </Text><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> possède t-il un acte de naissance ? *
      </Text>
 </Text>



  <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:10,marginBottom:15}}>
    <Text style={{marginLeft:3,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked === 'first' ? 'checked' : 'unchecked' }
        onPress={async () => {
          
          setChecked('first')
          setActNaissance('1#Oui')
          actSet("1#Oui")
   
       // await AsyncStorage.setItem("actNaissance","1#Oui")
        }}
      />

      <Text style={{paddingLeft:10,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked === 'second' ? 'checked' : 'unchecked' }
        onPress={async () => {

          setChecked('second')
          setActNaissance('2#Non')
          actSet("2#Non")
          //await AsyncStorage.setItem("actNaissance","1#Oui")

        }}
      />
</View>
<Text style={( nom?.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q2. </Text>Nom *</Text>
   


<TextInput 
    placeholder='Nom' 
   
    placeholderTextColor={'black'}
    style={[styles.tInput]}
    value={nom}
   
    autoCapitalize="characters"
     keyboardType="ascii-capable"
    onFocus={()=>{
      setNomT(true)}}
    onChangeText={(value)=>{
      resetTimer()
      setNom(value.replace(/[0-9]/g, '').toUpperCase())}}
    
    />
    {(nomToucher && nom?.length<2)?(<Text style={{color:'#dc143c'}}>Au moins deux caractères</Text>):(null)}
    <Text style={( prenom?.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q3. </Text>Prénom *</Text>
  
    <TextInput 
    placeholder='Prenom' 
   
    placeholderTextColor={'black'}
    style={[styles.tInput]}
    value={prenom}
   
    autoCapitalize="characters"
     keyboardType="ascii-capable"
    onFocus={()=>{setPrenomT(true)}}
    onChangeText={(value)=>{
      resetTimer()
      setPrenom(value.toUpperCase())}}
    
    />
    {(prenomToucher && prenom?.length<2)?(<Text style={{color:'#dc143c'}}>Au moins deux caractères</Text>):(null)}



  <Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q4. </Text>Surnom</Text>

<TextInput 
  placeholder='Surnom' 
 
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setSurnom(value.toUpperCase())}}
  value={surnom}
  />
  
     
   
 
<Text style={( sexe?.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q6. </Text>Quel est le sexe de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>

  <SelectList
  save={'key'}
    maxHeight={100}
    inputStyles={styles.selectT}
    setSelected={async (value:any)=>{
      if (await conflictsWithStoredCoupleSex(value)) {
        customAlert(
          'Incohérence de sexe',
          'Le chef de ménage et son conjoint ou sa conjointe doivent être de sexe opposé. Veuillez rectifier le sexe.',
        )
        setSexe('')
        return
      }
      setSexe(value)
    }}
         boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
         dropdownTextStyles={styles.drop}

         defaultOption={defaultSexe}
             placeholder={'Selectionner une réponse'}
              data={dataSexe}
        />
         <Text style={( (year?.length<4||day?.length!==2||month?.length!==2))?[styles.tText,{paddingTop:20,color:'red'}]:[styles.tText,{paddingTop:20}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q7. </Text>Quelle est la date de naissance de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text>? *</Text>
         { (focusDate && ((Number(year)>Number(new Date().toISOString().split('-')[0]))||year?.length!=4)||(focusDay && day?.length!=2)||(focusMonth && month?.length!=2))?(<Text style={{color:'#dc143c'}}>Date incorrecte !</Text>):(null)}

 <View style={styles.container2}>
  <TextInput

placeholderTextColor={'black'}
        style={styles.input}
        placeholder="JJ"
     maxLength={2}
        keyboardType="numeric"
        value={day}
        onChangeText={(text) => {
          resetTimer()
          setDay(text)
          if(text?.length==2){
            verifJour(text)
          }
       
        }}

        onFocus={()=>{setFocusDay(true)}}
      />
      <TextInput
      placeholderTextColor={'black'}
        style={styles.input}
        placeholder="MM"
        keyboardType="numeric"
        value={month}
        maxLength={2}
        onChangeText={(text) => {
          resetTimer()
          setMonth(text)
          if(text?.length==2){
            
            verifMois(text)
          }

        
         

         
        }}
        onFocus={()=>{setFocusMonth(true)}}
      />
      <TextInput
        style={styles.input}
        placeholder="AAAA"
        placeholderTextColor={'black'}
        maxLength={4}
        keyboardType="numeric"
        value={year}
        onFocus={()=>{
          setFocusDate(true)
        }}
        onChangeText={(text) => {
          resetTimer()
          
          setYear(text)
          if(text?.length==4){
            verifiDate(text)
          }
          if(month=="99" || day=="99"){
            setMonth("99")
            setDay("99")
          }

         
          
         
        }}
      />
    </View>

{/* <TouchableOpacity 
 style={{alignItems:'flex-start',
          backgroundColor:'#87cefa',
        borderWidth:1,
      borderRadius:5,
    height:40,
  width:330,
  marginTop:20,

}}
 onPress={() => setOpen(true)}>
   <Text style={{color:'white',paddingTop:3,paddingLeft:4,fontSize:25,textAlign:'center'}}>Choisir la date de naissance</Text></TouchableOpacity>
  
      <DatePicker
        modal
        mode={'date'}
        open={open}
        date={date}
        onConfirm={(date) => {
          setOpen(false)
          setDate(date)
          setDateNaissance(date.toISOString().split('T')[0])

          setAge((Number(new Date().toISOString().split('-')[0])-Number(date.toISOString().split('-')[0])).toLocaleString())
          auth?.age((Number(new Date().toISOString().split('-')[0])-Number(date.toISOString().split('-')[0])).toLocaleString())
        }}
        onCancel={() => {
          setOpen(false)
        }}
      />*/}


  
  {(day?.length==2 && month?.length==2 && year?.length==4  && (Number(year)<=Number(new Date().toISOString().split('-')[0])) )?
  (<View><TextInput 
  
    editable={false}
    placeholderTextColor={'black'}
    style={[styles.tInput,{backgroundColor:'gray'}]}
    
    value={day+'-'+month+'-'+year}
    onChangeText={(value)=>{
      resetTimer()
      setDateNaissance(value)}}
    
    />
    <Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q8. </Text>Quel est l'age de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>

<TextInput 
 
  // value={(Number(new Date().toISOString().split('-')[0])-Number(year)).toString()}
   value={calculAge(year,month,day).split('-')[0].split('.')[0]}
   editable={false}
   onChangeText={(value)=>{
    resetTimer()

     setAge(value)
     setAgeEnMois(calculAge(year,month,day).split('-')[1])
   // console.log("aaa <======> ",age)
  }}
 
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  
  /></View>):(null)}





{(Number(calculAge(year,month,day).split('-')[0].split('.')[0]))>=18?(<View>
  <Text style={( checkedPermis?.length==0 )?[styles.tText,{marginTop:10,color:'red'}]:[styles.tText,{marginTop:10}]}>
 
 <Text><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q9. </Text> <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> possède t-il un permis de conduire ? *
      </Text>
 </Text>



  <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:10,marginBottom:15}}>
   
<Text style={{marginLeft:3,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checkedPermis === 'first' ? 'checked' : 'unchecked' }
        onPress={async () => {
          
          setCheckedPermis('first')
          setPermis('1#Oui')
        await AsyncStorage.setItem("permis","1#Oui")
        }}
      />

      <Text style={{paddingLeft:10,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checkedPermis === 'second' ? 'checked' : 'unchecked' }
        onPress={async () => {

          setCheckedPermis('second')
          setPermis('2#Non')
          await AsyncStorage.setItem("permis","2#Non")
        }}
      />
</View>
</View>):(null)}

  





<Text style={( presence?.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q3_1. </Text><Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> est-il/elle présent(e) au moment de l'enquête ? * </Text>
{chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

<SelectList
save={'key'}
  maxHeight={100}
  inputStyles={styles.selectT}
  boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%'}}
         dropdownTextStyles={styles.drop}
  setSelected={(value)=>{
    setPresence(value)
   
  }}
       defaultOption={defaultPresent}
           placeholder={"Selectionner une réponse"}
            data={dataPresent}
      />

   


{(Number(calculAge(year,month,day).split('-')[0].split('.')[0]))>=15?(
    <View>
   

{Number(numeroOrdre)==1?(<View>
  <Text style={( telephone.length==0 )?[styles.tText,{color:'red'}]:[styles.tText]}>
  <Text style={[styles.tText,{marginTop:15}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q5. </Text>Quel est le numéro de téléphone de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ? *</Text>
 </Text></View>):(<Text style={[styles.tText,{marginTop:15}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q5. </Text>Quel est le numéro de téléphone de <Text style={{color:'black',fontFamily:fonts.Black}}>{prenom}</Text> ?</Text>
)}

  <TextInput 
  placeholder='Téléphone' 
  keyboardType="numeric"
  onFocus={()=>{setT(true)}}
  placeholderTextColor={'black'}
  style={styles.tInput}
  value={telephone}
  maxLength={8}
  onChangeText={(value)=>{
    resetTimer()
    setTelephone(value)}}
  
  />
     {(tToucher && (telephone?.replace(/\s/g, '')?.length!=8||!estNumerique(telephone)||!estValide(telephone)))?(<Text style={{color:'#dc143c'}}>Veuillez respecter le format :xxxxxxxx</Text>):(null)}

{(telephone=="00000000")?(<Text style={{color:'#dc143c'}}>Numéro invalide</Text>):(null)}
</View>):(null)}
  


  {(Number(numeroOrdre))==1?(
    <View>
   


  <Text style={(( Number(numeroOrdre)==1 && telephoneRessource.length==0) )?[styles.tText,{color:'red'}]:[styles.tText]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q5_1. </Text> Entrer le téléphone d'une personne ressource * </Text>
  <TextInput 
  placeholder='Téléphone' 
  keyboardType="numeric"
 onFocus={()=>{setTRessource(true)}}
  placeholderTextColor={'black'}
  style={styles.tInput}
  value={telephoneRessource}
  maxLength={8}
  onChangeText={(value)=>{
    resetTimer()
    setTelephoneRessource(value)}}
  
  />
     {(tToucherRessource && (telephoneRessource?.replace(/\s/g, '')?.length!=8||!estNumerique(telephoneRessource)||!estValide(telephoneRessource)))?(<Text style={{color:'#dc143c'}}>Veuillez respecter le format :xxxxxxxx</Text>):(null)}

{(telephoneRessource=="00000000")?(<Text style={{color:'#dc143c'}}>Numéro invalide</Text>):(null)}
</View>):(null)}










<View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',width:'90%',paddingTop:10}}>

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
let tel=""
  if(telephone?.length==0){
    tel="99999999"
  }else {

    tel=telephone

  }
  auth?.sexeCourantEdit(sexe)
  setAge(calculAge(year,month,day).split('-')[0])
  setAgeEnMois(calculAge(year,month,day).split('-')[1])
   //setAge((Number(new Date().toISOString().split('-')[0])-Number(year)).toString())
   setDateNaissance(day+'-'+month+'-'+year)
   auth?.prenomCourantEdit(prenom)
   auth?.age(calculAge(year,month,day).split('-')[0])
   let exist:any=[]
    const key :any=await getRealmKey2()
   let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   //console.log("exist vrai ou faux",numeroExist)
 
   if (numeroExist) {
    // console.log("numero order Exist",numeroOrdre)
     let num:any=[]
     num=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     realm.write(() => {
       num[0].numero=numeroOrdre
 
     }
 
       
  
  )
     
   }
   else{
     realm.write(()=>{
       realm.create('nemero_ordre', {
         numeroMenage:auth?.menageCourant.code,
         numero:numeroOrdre,
        
   
        
       })
       ; 
     })
 
   }
   //auth?.numeroOrdreEdit(Number(numeroOrdre))
   exist=realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${numeroOrdre}'`)
  
   if(exist?.length>0){
    
     
    // console.log("section3_1 existante",exist[0].numeroOrdre)
   
     realm.write(() => {
       exist[0].numeroOrdre=numeroOrdre,
       exist[0].nom=nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
       exist[0].prenom=prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
       exist[0].surnom=surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
       exist[0].telephone=tel,
       exist[0].sexe=sexe,
       exist[0].possedeWuri=possedeWuri,
       exist[0].possedePermis=permis,
       exist[0].telephoneRessource=telephoneRessource,
       exist[0].dateNaissance=day+'-'+month+'-'+year,
       exist[0].acteNaissance=acteNaissance,
       exist[0].age=calculAge(year,month,day).split('-')[0].split('.')[0],
       //exist[0].age=age,
       exist[0].ageEnMois=calculAge(year,month,day).split('-')[1],
       exist[0].presence=presence,
       exist[0].vieContinue=vieContinue,
       exist[0].intentionRester=intentionRester,
       exist[0].possederJustificatifWuri=possederJustificatifWuri
     }
 
       
  
  )
 
   //customAlert("Enregistrement reussi")
   }
   else{
//console.log("Nouveau membre en cours d'ajout")
     realm.write(()=>{
       realm.create('section3_1', {
         numeroMenage:auth?.menageCourant.code,
         numeroOrdre:numeroOrdre,
         nom:nom.toUpperCase(),
         prenom:prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
         surnom:surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
         telephone:tel,
         sexe:sexe,
         possederJustificatifWuri:possederJustificatifWuri,
         possedePermis:permis,
         telephoneRessource:telephoneRessource,
         possedeWuri:possedeWuri,
         dateNaissance:day+'-'+month+'-'+year,
         acteNaissance:acteNaissance,
         age:calculAge(year,month,day).split('-')[0].split('.')[0],
         ageEnMois:calculAge(year,month,day).split('-')[1],
         presence:presence,
         vieContinue:vieContinue,
         intentionRester:intentionRester
   
        
       })
       ; 
     })
 
     
   
 
   }
   realm.close()
  navigation.navigate('Identification du ménage')
}
  
  }>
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
 console.log("exist vrai ou faux",numeroExist)

  let exist:any=[]
  auth?.numeroOrdreEdit(Number(numeroOrdre))
  let realm = new Realm({path: 'rsucollecte.realm'})
  if (numeroExist) {
    console.log("numero order Exist",numeroOrdre)
    let num:any=[]
    num=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    realm.write(() => {
      num[0].numero=numeroOrdre

    }

      
 
 )
    
  }
  else{
    realm.write(()=>{
      realm.create('nemero_ordre', {
        numeroMenage:auth?.menageCourant.code,
        numero:numeroOrdre,
       
  
       
      })
      ; 
    })

  }
   exist=realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${numeroOrdre}'`)
 
  if(exist?.length>0){
    
    
    console.log("section3_1 existante",exist[0].numeroOrdre)
  
    realm.write(() => {
      exist[0].numeroOrdre=numeroOrdre,
      exist[0].nom=nom,
      exist[0].prenom=prenom,
      exist[0].surnom=surnom,
      exist[0].telephone=telephone,
      exist[0].sexe=sexe,
      exist[0].dateNaissance=date.toISOString().split('T')[0],
      exist[0].acteNaissance=acteNaissance,
      exist[0].age=age
    }

      
 
 )

  customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section3_1', {
        numeroMenage:auth?.menageCourant.code,
        numeroOrdre:numeroOrdre,
        nom:nom,
        prenom:prenom,
        surnom:surnom,
        telephone:telephone,
        sexe:sexe,
        dateNaissance:dateNaissance,
        acteNaissance:acteNaissance,
        age:age,
  
       
      })
      ; 
    })

   

    realm.close()

  }
 
}}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>*/}




<TouchableOpacity
style={{ backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
marginRight:10,
paddingTop:10,
marginBottom:10}}
onPress={async ()=>{
  auth?.numeroOrdreCourantEdit(numeroOrdre)
  
  if(valideDate(day,month,year)){
    await AsyncStorage.setItem("dateNaissance",year+'-'+month+'-'+day)

    if(telephone?.length==0){
      auth?.sexeCourantEdit(sexe)
   setAge(calculAge(year,month,day).split('-')[0])
   setAgeEnMois(calculAge(year,month,day).split('-')[1])
    //setAge((Number(new Date().toISOString().split('-')[0])-Number(year)).toString())
    setDateNaissance(day+'-'+month+'-'+year)
    auth?.prenomCourantEdit(prenom)
    auth?.age(calculAge(year,month,day).split('-')[0])
    let exist:any=[]
     const key :any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
    //console.log("exist vrai ou faux",numeroExist)
  
    if (numeroExist) {
     // console.log("numero order Exist",numeroOrdre)
      let num:any=[]
      num=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
      realm.write(() => {
        num[0].numero=numeroOrdre
  
      }
  
        
   
   )
      
    }
    else{
      realm.write(()=>{
        realm.create('nemero_ordre', {
          numeroMenage:auth?.menageCourant.code,
          numero:numeroOrdre,
         
    
         
        })
        ; 
      })
  
    }
    //auth?.numeroOrdreEdit(Number(numeroOrdre))
    exist=realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${numeroOrdre}'`)
   
    if(exist?.length>0){
     
      
    //  console.log("section3_1 existante",exist[0].numeroOrdre)
    
      realm.write(() => {
        exist[0].numeroOrdre=numeroOrdre,
        exist[0].nom=nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
        exist[0].prenom=prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
        exist[0].surnom=surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
        exist[0].telephone="999999999",
        exist[0].sexe=sexe,
        exist[0].possedePermis=permis,
        exist[0].telephoneRessource=telephoneRessource,
        exist[0].dateNaissance=day+'-'+month+'-'+year,
        exist[0].acteNaissance=acteNaissance,
        exist[0].age=calculAge(year,month,day).split('-')[0].split('.')[0],
        //exist[0].age=age,
        exist[0].ageEnMois=calculAge(year,month,day).split('-')[1],
        exist[0].presence=presence,
        exist[0].vieContinue=vieContinue,
        exist[0].intentionRester=intentionRester,
        exist[0].possedeWuri=possedeWuri,
        exist[0].possederJustificatifWuri=possederJustificatifWuri

      }
  
        
   
   )
  
    //customAlert("Enregistrement reussi")
    }
    else{
 //console.log("Nouveau membre en cours d'ajout")
      realm.write(()=>{
        realm.create('section3_1', {
          numeroMenage:auth?.menageCourant.code,
          numeroOrdre:numeroOrdre,
          nom:nom.toUpperCase(),
          prenom:prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
          surnom:surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
          telephone:"99999999",
          sexe:sexe,
          possedePermis:permis,
          telephoneRessource:telephoneRessource,
          dateNaissance:day+'-'+month+'-'+year,
          acteNaissance:acteNaissance,
          age:calculAge(year,month,day).split('-')[0].split('.')[0],
          ageEnMois:calculAge(year,month,day).split('-')[1],
          presence:presence,
          vieContinue:vieContinue,
          intentionRester:intentionRester,
          possedeWuri:possedeWuri,
          possederJustificatifWuri:possederJustificatifWuri

    
         
        })
        ; 
      })
  
      
      realm.close()
  
    }
   //auth?.age(age)
    
   
   // navigation.navigate('Membres du ménage (2/2)')
   
    }else{
      auth?.sexeCourantEdit(sexe)
      setAge(calculAge(year,month,day).split('-')[0])
      setAgeEnMois(calculAge(year,month,day).split('-')[1])
       //setAge((Number(new Date().toISOString().split('-')[0])-Number(year)).toString())
       setDateNaissance(day+'-'+month+'-'+year)
       
       auth?.prenomCourantEdit(prenom)
       auth?.age(calculAge(year,month,day).split('-')[0])
       let exist:any=[]
       let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
      // console.log("exist vrai ou faux",numeroExist)
     
       if (numeroExist) {
       //  console.log("numero order Exist",numeroOrdre)
         let num:any=[]
         num=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
         realm.write(() => {
           num[0].numero=numeroOrdre
     
         }
     
           
      
      )
         
       }
       else{
         realm.write(()=>{
           realm.create('nemero_ordre', {
             numeroMenage:auth?.menageCourant.code,
             numero:numeroOrdre,
            
       
            
           })
           ; 
         })
     
       }
       //auth?.numeroOrdreEdit(Number(numeroOrdre))
       exist=realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${numeroOrdre}'`)
      
       if(exist?.length>0){
        
         
        // console.log("section3_1 existante",exist[0].numeroOrdre)
       
         realm.write(() => {
           exist[0].numeroOrdre=numeroOrdre,
           exist[0].nom=nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
           exist[0].prenom=prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
           exist[0].surnom=surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
           exist[0].telephone=telephone,
           exist[0].sexe=sexe,
           exist[0].possedePermis=permis,
           exist[0].telephoneRessource=telephoneRessource,
           exist[0].dateNaissance=day+'-'+month+'-'+year,
           exist[0].acteNaissance=acteNaissance,
           //exist[0].age=calculAge(year,month,day).split('-')[0],
           exist[0].age=calculAge(year,month,day).split('-')[0].split('.')[0],
           exist[0].ageEnMois=calculAge(year,month,day).split('-')[1],
           exist[0].presence=presence,
           exist[0].vieContinue=vieContinue,
           exist[0].intentionRester=intentionRester,
           exist[0].possedeWuri=possedeWuri,
           exist[0].possederJustificatifWuri=possederJustificatifWuri

         }
     
           
      
      )
     
       //customAlert("Enregistrement reussi")
       }
       else{
   // console.log("Nouveau membre en cours d'ajout")
         realm.write(()=>{
           realm.create('section3_1', {
             numeroMenage:auth?.menageCourant.code,
             numeroOrdre:numeroOrdre,
             nom:nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
             prenom:prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
             surnom:surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
             telephone:telephone,
             sexe:sexe,
             possedePermis:permis,
             telephoneRessource:telephoneRessource,
             dateNaissance:day+'-'+month+'-'+year,
             acteNaissance:acteNaissance,
             age:calculAge(year,month,day).split('-')[0].split('.')[0],
             ageEnMois:calculAge(year,month,day).split('-')[1],
             presence:presence,
             vieContinue:vieContinue,
             intentionRester:intentionRester,
             possedeWuri:possedeWuri,
             possederJustificatifWuri:possederJustificatifWuri

       
            
           })
           ; 
         })
     
         
         realm.close()
     
       }
      //auth?.age(age)
       
      customAlert("Sauvegarde effectuée")

      if(auth?.edition=="Oui"){
        customAlert("Correction","Veuillez passer à l'ecran suivant pour s'assurer de la coherence des données si vous avez effectué une modification")
      }
       //navigation.navigate('Membres du ménage (2/2)')
      

    }
   
  }
  else{
   console.log("Erreur liee à la date")
  }
 
  }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>





<TouchableOpacity
style={
  (
    (vieContinue=="2#Non" && intentionRester?.length==0)||
    telephone=="00000000"||
    
    (telephone?.length>0 && (!estValide(telephone)|| telephone?.length<8))||
    ( Number(numeroOrdre)==1 && telephoneRessource.length==0)||
    telephoneRessource=="00000000"||
    (telephoneRessource?.length>0 && (!estValide(telephoneRessource)|| telephoneRessource?.length<8))||
    vieContinue?.length==0||
     presence?.length==0|| 
     dateNaissance?.length==0||
  
     checked?.length==0||
     (Number(numeroOrdre)==1 && telephone.length==0)||
  
     ((Number(calculAge(year,month,day).split('-')[0].split('.')[0]))>=18 &&  checkedPermis?.length==0 )||
  
     nom?.length<2||
     prenom?.length<2||
     sexe?.length==0||
     year?.length!=4||
     (Number(year)>Number(new Date().toISOString().split('-')[0]))||
     day?.length!=2||
     month?.length!=2)?{
  backgroundColor:'#b22222',
  borderWidth:1,
  borderRadius:5,
  width:90,
  height:50,
  paddingTop:10,
  marginBottom:10,

}:{ backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10}}
disabled={
  (vieContinue=="2#Non" && intentionRester?.length==0)||
  telephone=="00000000"||
  (Number(numeroOrdre)==1 && telephone.length==0)||

  (telephone?.length>0 && !estValide(telephone)&& telephone?.length<8)||
  ( Number(numeroOrdre)==1 && telephoneRessource.length==0)||
  telephoneRessource=="00000000"||
  (telephoneRessource?.length>0 && !estValide(telephoneRessource)&& telephoneRessource?.length<8)||
  vieContinue?.length==0||
   presence?.length==0|| 
   dateNaissance?.length==0||

   checked?.length==0||

   ((Number(calculAge(year,month,day).split('-')[0].split('.')[0]))>=18 &&  checkedPermis?.length==0 )||

   nom?.length<2||
   prenom?.length<2||
   sexe?.length==0||
   year?.length!=4||
   (Number(year)>Number(new Date().toISOString().split('-')[0]))||
   day?.length!=2||
   month?.length!=2
  }

onPress={async ()=>{
  setChargement(true)
  await AsyncStorage.setItem("PRESENCE",presence)
  auth?.numeroOrdreCourantEdit(numeroOrdre)
  
  if(valideDate(day,month,year)){
    await AsyncStorage.setItem("dateNaissance",year+'-'+month+'-'+day)
    await AsyncStorage.setItem("SEXECOURANT",sexe)

    if(numeroOrdre=="1"){
      await AsyncStorage.setItem("AGEC",calculAge(year,month,day).split('-')[0].split('.')[0])
      await AsyncStorage.setItem("SEXEC",sexe)
    }
   
    if(telephone?.length==0){
      auth?.sexeCourantEdit(sexe)
   setAge(calculAge(year,month,day).split('-')[0])
   setAgeEnMois(calculAge(year,month,day).split('-')[1])
    //setAge((Number(new Date().toISOString().split('-')[0])-Number(year)).toString())
    setDateNaissance(day+'-'+month+'-'+year)
    auth?.prenomCourantEdit(prenom)
    auth?.age(calculAge(year,month,day).split('-')[0].split('.')[0])
    let exist:any=[]
     const key :any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
    //console.log("exist vrai ou faux",numeroExist)
  
    if (numeroExist) {
     // console.log("numero order Exist",numeroOrdre)
      let num:any=[]
      num=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
      realm.write(() => {
        num[0].numero=numeroOrdre
  
      }
  
        
   
   )
      
    }
    else{
      realm.write(()=>{
        realm.create('nemero_ordre', {
          numeroMenage:auth?.menageCourant.code,
          numero:numeroOrdre,
         
    
         
        })
        ; 
      })
  
    }
    //auth?.numeroOrdreEdit(Number(numeroOrdre))
    exist=realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${numeroOrdre}'`)
   
    if(exist?.length>0){
     
      
     // console.log("section3_1 existante",exist[0].numeroOrdre)
    
      realm.write(() => {
        exist[0].numeroOrdre=numeroOrdre,
        exist[0].nom=nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
        exist[0].prenom=prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
        exist[0].surnom=surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
        exist[0].telephone="999999999",
        exist[0].sexe=sexe,
        exist[0].possedePermis=permis,
        exist[0].telephoneRessource=telephoneRessource,
        exist[0].dateNaissance=day+'-'+month+'-'+year,
        exist[0].acteNaissance=acteNaissance,
        exist[0].age=calculAge(year,month,day).split('-')[0].split('.')[0],
        //exist[0].age=age,
        exist[0].ageEnMois=calculAge(year,month,day).split('-')[1],
        exist[0].presence=presence,
        exist[0].vieContinue=vieContinue,
        exist[0].possedeWuri=possedeWuri,
        exist[0].intentionRester=intentionRester,
        exist[0].possederJustificatifWuri=possederJustificatifWuri

      }
  
        
   
   )
  
    //customAlert("Enregistrement reussi")
    }
    else{
// console.log("Nouveau membre en cours d'ajout")
      realm.write(()=>{
        realm.create('section3_1', {
          numeroMenage:auth?.menageCourant.code,
          numeroOrdre:numeroOrdre,
          nom:nom.toUpperCase(),
          prenom:prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
          surnom:surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
          telephone:"99999999",
          sexe:sexe,
          dateNaissance:day+'-'+month+'-'+year,
          acteNaissance:acteNaissance,
          age:calculAge(year,month,day).split('-')[0].split('.')[0],
          ageEnMois:calculAge(year,month,day).split('-')[1],
          presence:presence,
          vieContinue:vieContinue,
          intentionRester:intentionRester,
          possedeWuri:possedeWuri,
          possedePermis:permis,
          telephoneRessource:telephoneRessource,
          possederJustificatifWuri:possederJustificatifWuri

    
         
        })
        ; 
      })
  
      
      realm.close()
  
    }
   //auth?.age(age)
    
   
    navigation.navigate('Membres du ménage (2/2)')
   
    }else{
      auth?.sexeCourantEdit(sexe)
      setAge(calculAge(year,month,day).split('-')[0])
      setAgeEnMois(calculAge(year,month,day).split('-')[1])
       //setAge((Number(new Date().toISOString().split('-')[0])-Number(year)).toString())
       setDateNaissance(day+'-'+month+'-'+year)
       
       auth?.prenomCourantEdit(prenom)
       auth?.age(calculAge(year,month,day).split('-')[0].split('.')[0])
       let exist:any=[]
        const key :any=await getRealmKey2()
       let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
       //console.log("exist vrai ou faux",numeroExist)
     
       if (numeroExist) {
        // console.log("numero order Exist",numeroOrdre)
         let num:any=[]
         num=realm.objects("nemero_ordre").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
         realm.write(() => {
           num[0].numero=numeroOrdre
     
         }
     
           
      
      )
         
       }
       else{
         realm.write(()=>{
           realm.create('nemero_ordre', {
             numeroMenage:auth?.menageCourant.code,
             numero:numeroOrdre,
            
       
            
           })
           ; 
         })
     
       }
       //auth?.numeroOrdreEdit(Number(numeroOrdre))
       exist=realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`).filtered(`numeroOrdre=='${numeroOrdre}'`)
      
       if(exist?.length>0){
        
         
       //  console.log("section3_1 existante",exist[0].numeroOrdre)
       
         realm.write(() => {
           exist[0].numeroOrdre=numeroOrdre,
           exist[0].nom=nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
           exist[0].prenom=prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
           exist[0].surnom=surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
           exist[0].telephone=telephone,
           exist[0].sexe=sexe,
           exist[0].dateNaissance=day+'-'+month+'-'+year,
           exist[0].acteNaissance=acteNaissance,
           //exist[0].age=calculAge(year,month,day).split('-')[0],
           exist[0].age=calculAge(year,month,day).split('-')[0].split('.')[0],
           exist[0].ageEnMois=calculAge(year,month,day).split('-')[1],
           exist[0].presence=presence,
           exist[0].vieContinue=vieContinue,
           exist[0].possedeWuri=possedeWuri,
           exist[0].intentionRester=intentionRester,
           exist[0].possedePermis=permis,
           exist[0].telephoneRessource=telephoneRessource,
           exist[0].possederJustificatifWuri=possederJustificatifWuri

         }
     
           
      
      )
     
       //customAlert("Enregistrement reussi")
       }
       else{
   // console.log("Nouveau membre en cours d'ajout")
         realm.write(()=>{
           realm.create('section3_1', {
             numeroMenage:auth?.menageCourant.code,
             numeroOrdre:numeroOrdre,
             nom:nom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(),
             prenom:prenom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
             surnom:surnom?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
             telephone:telephone,
             sexe:sexe,
             dateNaissance:day+'-'+month+'-'+year,
             acteNaissance:acteNaissance,
             age:calculAge(year,month,day).split('-')[0].split('.')[0],
             ageEnMois:calculAge(year,month,day).split('-')[1],
             presence:presence,
             vieContinue:vieContinue,
             intentionRester:intentionRester,
             possedeWuri:possedeWuri,
             possedePermis:permis,
             telephoneRessource:telephoneRessource,
            possederJustificatifWuri:possederJustificatifWuri

       
            
           })
           ; 
         })
     
         
         realm.close()
     
       }
      //auth?.age(age)

    
         /* await AsyncStorage.setItem('nomChefPre',auth?.menageCourant['nomRepondant'])
          await AsyncStorage.setItem('prenomChefPre',auth?.menageCourant['prenomRepondant'])  
          await AsyncStorage.setItem('telephoneChefPre',auth?.menageCourant['telRepondant'])
          
          if(Number(numeroOrdre)==1){
            await AsyncStorage.setItem('nomChefCollecte',nom)
            await AsyncStorage.setItem('prenomChefCollecte',prenom)
            await AsyncStorage.setItem('telephoneChefCollecte',telephone)
         
          }*/
          
      
       navigation.navigate('Membres du ménage (2/2)')
      

    }
   
  }
  else{
   console.log("Erreur liee à la date")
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
    drop:{
    color:'#475569',
    fontSize:14,
    fontFamily:fonts.Regular,
    width:'90%',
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
    
    checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginRight: 10,
  },
    checkbox: {
      alignSelf: 'center',
    },
    label: {
      margin: 8,
    },
    container2: {
    
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width:'90%',
      paddingBottom:10
    },
    selectT:{
    fontSize:15,
    fontFamily:fonts.Medium,
    color:'#0F172A',
  },

    input: {
      width: '30%',
      height: 40,
      borderWidth: 2,
      borderColor: '#0000ff',
      borderRadius: 4,
      paddingLeft: 10,
      color:'black',

  
    },
         buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom:60,
    width:"90%"
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  btnText: {
    color: 'white',
    fontWeight: '600',
    fontSize:20
  },
  btnPrimary: {
    backgroundColor: '#0000ff',
    borderColor: '#0000ff',
  },
  btnPrimaryText: {
    color: 'white',
  }
});

//make this component available to the app
export default Section3;
