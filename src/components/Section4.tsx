//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Button, Alert, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { SelectList } from 'react-native-dropdown-select-list';
import useAuth from '../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { fonts } from '../fonts';
import Dialog from "react-native-dialog";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';


const sexe=[{label:'Masculin',value:'1'},{label:'Feminin',value:'2'}]
Icon.loadFont();
const Section4 = ({navigation},{camera}:any) => {
      const resetTimer = useInactivity();

  const auth = useAuth();
  const [selectedItems,setSelectedItems]=useState([])
  const [defaultRepondant,setDefaultRepondant]=useState({key:'',value:''})
  const [mere, setMere] = useState(false);
  const [numeroOrdreMere, setNumeroOrdreMere] = useState('');
  const [lien, setLien] = useState(true);
  const [photo, setPhoto] = useState(false);
  const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const [affAutre, setAffAutre] = useState(false)
  const [affSol, setAffSol] = useState(false)
  const [chargement, setChargement] = useState(false);

  const [logemt, setLogemt] = useState(false)

  const [zone, setZone] = useState(false)


  const [age, setAge] = useState('0')

  const [ordure, setOrdure] = useState('');
  const [agence, setAgence] = useState('ISSP');

  const [ordureAutre, setOrdureAutre] = useState('');
  const [pieceNb, setPieceNb]=useState(false)
  const [zoneResidence, setZoneResidence] = useState('');
  const [autreTypeLogementBatimenePrincipal, setAutreTypeLogementBatimentPrincipal] = useState('');
  const [typeLogementBatimenePrincipal, setTypeLogementBatimentPrincipal] = useState('');
  
  const [principalSourceEau, setPrincipalSourceEau] = useState('');
  const [principalSourceEauAutre, setPrincipalSourceEauAutre] = useState('');
  const [principalSourceEau2Autre, setPrincipalSourceEau2Autre] = useState('');
  const [principalSourceEau2, setPrincipalSourceEau2] = useState('');
  const [natureMurBatimentPrincipalAutre, setNatureMurBatimentPrincipalAutre] = useState('');
  const [nature, setNature] = useState(false)

  const [natureMurBatimentPrincipal, setNatureMurBatimentPrincipal] = useState('');
  const [natureToitureBatimentPrincipal, setNatureToitureBatimentPrincipal] = useState('');
  const [natureToiturePre, setNatureToiturePre] = useState('');
  const [natureSol, setNatureSol] = useState('');
  const [natureSolPre, setNatureSolPre] = useState('');
  const [principalModeEclairageAutre, setPrincipalModeEclairageAutre] = useState('');

  const [principalModeEclairage, setPrincipalModeEclairage] = useState('');
  const [typeAisance, setTypeAisance] = useState('');
  const [typeAisanceAutre, setTypeAisanceAutre] = useState('');
  const [statutOcupationLogementAutre, setStatutOcupationLogementAutre] = useState('');

  const [sourceEnergieCuisineAutre, setSourceEnergieCuisineAutre] = useState('');

  const [statutOcupationLogement, setStatutOcupationLogement] = useState('');
  const [sourceEnergieCuisine, setSourceEnergieCuisine] = useState('');
  const [nbPieceLogement, setNbPieceLogement] = useState('');
  
  const [access1, setAccess1] = useState('');

  const [access2, setAccss2] = useState('');

  const [checked, setChecked] = React.useState('first');

  const [defaultSourceEau2, setDefaultSourceEau2] = useState({key:'',value:''});
  const [defaultOrdure, setDefaultOrdure] = useState({key:'',value:''});
  const [compteur, setCompteur] = useState(0);

  const [defaultZoneResidence, setDefaultZoneResidence] = useState({key:'',value:''});
  const [defaultTypeLogement, setDefaultTypeLogement] = useState({key:'',value:''});
  const [defaultSourceEau, setDefaultSourceEau] = useState({key:'',value:''});
  const [defaultNatureMur, setDefaultNatureMur] = useState({key:'',value:''});
  const [defaultNatureToiture, setDefaultNatureToiture] = useState({key:'',value:''});
  const [defaultNatureSol, setDefaultNatureSol] = useState({key:'',value:''});
  const [defaultModeEclairage, setDefaultModeEclairage] = useState({key:'',value:''});
  const [defaultTypeAisance, setDefaultTypeAisance] = useState({key:'',value:''});
  const [defaultStatutOccupation, setDefaultStatutOccupation] = useState({key:'',value:''});
  const [defaultSourceEnergie, setDefaultSourceEnergie] = useState({key:'',value:''});


 const dataZoneResidence=[
  { key: '1#Lotie', value: 'Lotie' },
  { key: '2#Non lotie', value: 'Non lotie' }
]

const dataAccess1=[
  { key: '1#Oui', value: 'Oui' }
 
]
const dataAccess2=[
  
  { key: '2#Non', value: 'Non' }
]

const dataTypeLogement=[
  { key: '1#Immeuble / appartement', value: 'Immeuble / appartement' },
  { key: '2#Villa', value: 'Villa' },
  { key: '3#Maison individuelle simple', value: 'Maison individuelle simple' },
  { key: '4#Bâtiment à plusieurs logements(celibaterium)', value: 'Bâtiment à plusieurs logements(celibaterium)' },
  { key: '5#Maison traditionnelle', value: 'Maison traditionnelle' },
  { key: '6#Autres', value: 'Autres' }
  
]


const dataSourceEau=[
  { key: "1#Barrage/rivière/cours d'eau/lac", value: "Barrage/rivière/cours d'eau/lac" },
  { key: '2#Puits ordinaire', value: 'Puits ordinaire' },
  { key: '3#Puits busé ordinaire', value: 'Puits busé ordinaire' },
  { key: "4#Puits busé ordinaire équipé d'un système de pompage", value: "Puits busé ordinaire équipé d'un système de pompage" },
  { key: '5#Forage', value: 'Forage' },
  { key: '6#Fontaine publique', value: 'Fontaine publique' },
  { key: '7#Robinet', value: 'Robinet' },
  { key: '8#Eau en bouteille/sachet', value: 'Eau en bouteille/sachet' },

  { key: '10#Autre', value: 'Autre' }
 
]

//  { key: "9#Bidon d'eau", value: "Bidon d'eau" },
 const dataNatureMur=[
  { key: '1#Ciment/Béton', value: 'Ciment/Béton' },
  { key: '2#Pierre', value: 'Pierre' },
  { key: '3#Brique(cuite)', value: 'Brique(cuite)' },
  { key: '4#Banco amelioré', value: 'Banco amelioré' },
  { key: '5#Banco(briques de terre)', value: 'Banco(briques de terre)' },
  { key: '6#Paille', value: 'Paille' },
  { key: '7#Autre', value: 'Autre' }
  
  
]
const dataNatureToiture=[
  { key: '1#Paille/chaune', value: 'Paille/chaune' },
  { key: '2#Terre', value: 'Terre' },
  { key: '3#Tôle', value: 'Tôle' },
  { key: '4#Dale', value: 'Dale' },
  { key: '5#Tuile', value: 'Tuile' },
  { key: '6', value: 'Autre' } 
]
const dataNaturSol=[
  { key: '1#Terre battue', value: 'Terre battue' },
  { key: '2#Sable', value: 'Sable' },
  { key: '3#Chape de ciment', value: 'Chape de ciment' },
  { key: '4#Carreau', value: 'Carreau' },
  { key: '5#Moquette', value: 'Moquette' },
   { key: '6', value: 'Autre' }
  
  
]

const dataOrdure=[
  { key: '1#Dépotoir public', value: 'Dépotoir public' },
  { key: '2#Ramassage', value: 'Ramassage' },
  { key: '3#Brulées par le ménage', value: 'Brulées par le ménage' },
  { key: '4#Enterrées par le ménage', value: 'Enterrées par le ménage' },
  { key: '5#Dépotoir sauvage', value: 'Dépotoir sauvage' },
  { key: '7#Compostage', value: 'Compostage' },

  { key: '6#Autre', value: 'Autre' }
  
  
]

 const dataModeEclairage=[
  { key: '1#Lampe à huile/pétrole', value: 'Lampe à huile/pétrole' },
  { key: '2#Lampe à gaz', value: 'Lampe à gaz' },
  { key: '3#Electricité réseau', value: 'Electricité réseau' },
  { key: '4#Energie solaire', value: 'Energie solaire' },
  { key: '5#Groupe électrogène', value: 'Groupe électrogène' },
  { key: '6#Bougie', value: 'Bougie' },
  { key: '7#Lampe chargeable/batterie', value: 'Lampe chargeable/batterie' },
  { key: '8#Torche à pile/Lampe à pile', value: 'Torche à pile/Lampe à pile' },
  { key: '9#Bois à bruler', value: 'Bois à bruler' },
  { key: '10#Autre', value: 'Autre' }
 
  
]
 const dataTypeAisance=[
  { key: '1#Latrine à chasse manuelle', value: 'Latrine à chasse manuelle' },
  { key: '2#Latrine ECOSAN', value: 'Latrine ECOSAN' },
  { key: '3#Latrine VIP', value: 'Latrine VIP' },
  { key: '4#Latrine sanplat simple', value: 'Latrine sanplat simple' },
  { key: '5#Latrine traditionnelle avec dalle en béton', value: 'Latrine traditionnelle avec dalle en béton' },
  { key: '6#Latrine traditionnelle sans dalle en béton', value: 'Latrine traditionnelle sans dalle en béton' },
  { key: '7#La nature', value: 'La nature' },
  { key: '8#Autre', value: 'Autre' },
 
  
]
const dataStatutOccupation=[
  { key: '1#Proprietaire avec titre', value: 'Proprietaire avec titre' },
  { key: '2#Proprietaire sans titre', value: 'Proprietaire sans titre' },
  { key: '3#Locataire', value: 'Locataire' },
  { key: "4#Logé par l'employeur", value: "Logé par l'employeur" },
  { key: '5#Logé gratuitement', value: 'Logé gratuitement' },
  { key: '6#Nomade ou logement temporaire', value: 'Nomade ou logement temporaire' },
  { key: '7#Autre', value: 'Autre' }
 
]

 const dataSourceEnergie=[
  { key: '1#Bois ramassé', value: 'Bois ramassé' },
  { key: '2#Bois acheté', value: 'Bois acheté' },
  { key: '3#Charbon de bois', value: 'Charbon de bois' },
  { key: '4#Gaz', value: 'Gaz' },
  { key: '5#Electricité', value: 'Electricité' },
  { key: '7#Ne cuisine pas', value: 'Ne cuisine pas' },
  { key: '8#Bouse de boeuf', value: 'Bouse de boeuf' },

  { key: '6#Autres', value: 'Autres' }
  
]

const getAgence=async ()=>{
  let ag:any=  await AsyncStorage.getItem('agence')
  setAgence(ag)
}
const getData =async ()=>{
  const key:any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
  let section4:any= realm.objects("section4").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  if (section4.length>0) {
   // console.log("Section4",section4[0])
 

if(agence=="ISSP"){
  let x8=dataStatutOccupation.filter(function(el){
    return el.key==section4[0].statutOcupationLogement
  })
  //console.log("x1",x1[0])
  setDefaultStatutOccupation(x8[0])
  if(section4[0].statutOcupationLogement.split('/')[0]=="7#Autre"){
    setDefaultStatutOccupation({key:'7#Autre/'+section4[0].statutOcupationLogement.split('/')[1],value:"Autre"})
    setStatutOcupationLogementAutre(section4[0].statutOcupationLogement.split('/')[1])
  }
  let x=dataZoneResidence.filter(function(el){
    return el.key==section4[0].zoneResidence
  })
 setDefaultZoneResidence(x[0])


 let x1=dataTypeLogement.filter(function(el){
  return el.key==section4[0].typeLogementBatimenePrincipal
})
//console.log("x1",x1[0])

if(section4[0].typeLogementBatimenePrincipal.includes("6#Autres")){
setDefaultTypeLogement({key:'6#Autres/'+section4[0].typeLogementBatimenePrincipal.split('/')[1],value:"Autres"})
setAutreTypeLogementBatimentPrincipal(section4[0].typeLogementBatimenePrincipal.split('/')[1])
}
else{

setDefaultTypeLogement(x1[0])
}

let x2=dataSourceEau.filter(function(el){
return el.key==section4[0].principalSourceEauSaisonSeche
})
//console.log("x1",x1[0])
setDefaultSourceEau(x2[0])
if(section4[0].principalSourceEauSaisonSeche.includes("10#Autre")){
setDefaultSourceEau({key:'10#Autre/'+section4[0].principalSourceEauSaisonSeche.split('/')[1],value:"Autres"})
setPrincipalSourceEauAutre(section4[0].principalSourceEauSaisonSeche.split('/')[1])
}

  let x22=dataSourceEau.filter(function(el){
    return el.key==section4[0].principalSourceEauSaisonPluvieuse
  })
  //console.log("x1",x1[0])
  
  if(section4[0].principalSourceEauSaisonPluvieuse.includes("10#Autre")){
    setDefaultSourceEau2({key:'10#Autre/'+section4[0].principalSourceEauSaisonPluvieuse.split('/')[1],value:"Autres"})
    setPrincipalSourceEau2Autre(section4[0].principalSourceEauSaisonPluvieuse.split('/')[1])
  }else{
    setDefaultSourceEau2(x22[0])
  }

  let x3=dataNatureMur.filter(function(el){
    return el.key==section4[0].natureMurBatimentPrincipal
  })
  //console.log("x1",x1[0])
  setDefaultNatureMur(x3[0])
  if(section4[0].natureMurBatimentPrincipal.includes("7#Autre")){
    setDefaultNatureMur({key:'7#Autre/'+section4[0].natureMurBatimentPrincipal.split('/')[1],value:"Autre"})
    setNatureMurBatimentPrincipalAutre(section4[0].natureMurBatimentPrincipal.split('/')[1])
  }
  
  let x4=dataNatureToiture.filter(function(el){
    return el.key==section4[0].natureToitureBatimentPrincipal
  })
  
  if(section4[0].natureToitureBatimentPrincipal.split("#")[0]=="6"){
     
    setDefaultNatureToiture({ key: '6#/'+section4[0].natureToitureBatimentPrincipal.split('/')[1], value: 'Autre' })
    setAffAutre(true)
    setNatureToiturePre(section4[0].natureToitureBatimentPrincipal.split('/')[1])
  }else{
    setDefaultNatureToiture(x4[0])
  
  }
  //console.log("x1",x1[0])
  
  
  
  let x5=dataNaturSol.filter(function(el){
    return el.key==section4[0].natureSol
  })
  //console.log("x1",x1[0])
  
  
  
    if(section4[0].natureSol.split("#")[0]=="6"){
      setAffSol(true)
      setDefaultNatureSol({ key: '6#/'+section4[0].natureSol.split('/')[1], value: 'Autre' })
    
      setNatureSolPre(section4[0].natureSol.split('/')[1])
    }else{
      setDefaultNatureSol(x5[0])
    }
    
  
  let x6=dataModeEclairage.filter(function(el){
    return el.key==section4[0].principalModeEclairage
  })
  //console.log("x1",x1[0])
  setDefaultModeEclairage(x6[0])
  if(section4[0].principalModeEclairage.includes("10#Autre")){
    setDefaultModeEclairage({key:'10#Autre/'+section4[0].principalModeEclairage.split('/')[1],value:"Autre"})
    setPrincipalModeEclairageAutre(section4[0].principalModeEclairage.split('/')[1])
  }
  
  let x7=dataTypeAisance.filter(function(el){
    return el.key==section4[0].typeAisance
  })
  //console.log("x1",x1[0])
  setDefaultTypeAisance(x7[0])
  if(section4[0].typeAisance.split('/')[0]=="8#Autre"){
    setDefaultTypeAisance({key:'8#Autre/'+section4[0].typeAisance.split('/')[1],value:"Autre"})
    setTypeAisanceAutre(section4[0].typeAisance.split('/')[1])
  }
  
  
 
  
  let ord=dataOrdure.filter(function(el){
    return el.key==section4[0].ordure
  })
  //console.log("x1",x1[0])
  
  if(section4[0].ordure.includes("6#Autre")){
    setDefaultOrdure({key:'6#Autre/'+section4[0].ordure.split('/')[1],value:"Autre"})
    setOrdureAutre(section4[0].ordure.split('/')[1])
  }else{
    setDefaultOrdure(ord[0])
  
  }
  
  
  
  let x9=dataSourceEnergie.filter(function(el){
    return el.key==section4[0].sourceEnergieCuisine
  })
  //console.log("x1",x1[0])
  
  if(section4[0].sourceEnergieCuisine.split('/')[0]=="6#Autres"){
  
    setDefaultSourceEnergie({key:'6#Autres/'+section4[0].sourceEnergieCuisine.split('/')[1],value:"Autres"})
    setSourceEnergieCuisineAutre(section4[0].sourceEnergieCuisine.split('/')[1])
    
  
  //console.log("SEC fff ",sourceEnergieCuisine)
  //console.log("SECAutre fgf ",sourceEnergieCuisineAutre)
  
  }
  else{
    setDefaultSourceEnergie(x9[0])
  }
  setNbPieceLogement(section4[0].nbPieceLogement)
}
else{

  let x8=dataStatutOccupation.filter(function(el){
    return el.key==section4[0].statutOcupationLogement
  })
  //console.log("x1",x1[0])
  setDefaultStatutOccupation(x8[0])
  if(section4[0].statutOcupationLogement.split('/')[0]=="7#Autre"){
    setDefaultStatutOccupation({key:'7#Autre/'+section4[0].statutOcupationLogement.split('/')[1],value:"Autre"})
    setStatutOcupationLogementAutre(section4[0].statutOcupationLogement.split('/')[1])
  }
  let x22=dataSourceEau.filter(function(el){
    return el.key==section4[0].principalSourceEauSaisonPluvieuse
  })
  //console.log("x1",x1[0])
  
  if(section4[0].principalSourceEauSaisonPluvieuse.includes("10#Autre")){
    setDefaultSourceEau2({key:'10#Autre/'+section4[0].principalSourceEauSaisonPluvieuse.split('/')[1],value:"Autres"})
    setPrincipalSourceEau2Autre(section4[0].principalSourceEauSaisonPluvieuse.split('/')[1])
  }else{
    setDefaultSourceEau2(x22[0])
  }
}





realm.close()









    //console.log("Données de la section 4",section4[0])
    //Préremplir tous les selects



  } 
}

  useEffect(()=>{
      console.log('')
    //console.log('current year',Number(new Date().toISOString().split('-')[0]))
  },[date,defaultRepondant,lien,photo,mere,affAutre,affSol])
 
useEffect(()=>{
 getData()
  getAgence()

  navigation.setOptions({headerRight: () => (
    <View style={{flexDirection:'row'}}>

{auth?.edition=="Oui"? (<View style={{marginRight:30}}>
  <AntDesign onPress={()=>{ 
   
  navigation.navigate("Recapitulatif des données saisies")}} style={{}}   color="green" name="caretright" size={30} />
  </View>):(null)}
  <Button
      onPress={() =>{  
      
        
        auth?.logout()}}
      title="DECONNEXION"
      color="red"
    />
    </View>
  )})
 


},[])

  const onSelectedItemsChange = (selectedItems:any) => {
    setSelectedItems(selectedItems);
  };
    return (
      <ScrollView >
  <View style={styles.container}>

    

 {agence=="ISSP" ?(<View>
  <View style={{paddingTop:5}}>
     <Text style={( zoneResidence.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q1. </Text>Quelle est la zone de résidence du ménage ? *</Text>

<SelectList
      dropdownTextStyles={styles.drop}

  defaultOption={defaultZoneResidence}
  maxHeight={200}
  inputStyles={styles.selectT}
  setSelected={(value)=>{setZoneResidence(value)}}
       boxStyles={styles.select}
       
           placeholder={"Selectionner une zone"}
            data={dataZoneResidence}
      />

</View></View>):(null)}    



   

{agence=="ISSP"?(<View>
  <View style={{paddingTop:5}}>
<Text style={( typeLogementBatimenePrincipal.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q2. </Text>Quel est le type de logement du bâtiment principal ? *</Text>

<SelectList
save={'key'}
  maxHeight={250}
  dropdownTextStyles={styles.drop}
  inputStyles={styles.selectT}
  defaultOption={defaultTypeLogement}
  setSelected={(value)=>{

    if(zoneResidence=="2#Non lotie" && (value=="1#Immeuble / appartement" || value=="2#Villa")){
     setZone(true)
    }
    
    setTypeLogementBatimentPrincipal(value)}}
       boxStyles={styles.select}
       
           placeholder={"Selectionner le type"}
            data={dataTypeLogement}
      />

</View>
{typeLogementBatimenePrincipal.includes("6#Autres")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={autreTypeLogementBatimenePrincipal}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setTypeLogementBatimentPrincipal("6#Autres/"+value)
    setAutreTypeLogementBatimentPrincipal(value)
  }}
  
  /></View>
  
 ):(null)}




<View style={{paddingTop:5}}>
<Text style={( principalSourceEau.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q3. </Text>Quelle est la principale source d'approvisionnement en eau de boisson du ménage en saison sèche ? *</Text>

<SelectList
      dropdownTextStyles={styles.drop}
save={'key'}
  maxHeight={340}
  inputStyles={styles.selectT}
  defaultOption={defaultSourceEau}
  setSelected={(value)=>{  setPrincipalSourceEau(value)   }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner une source"}
            data={dataSourceEau}
      />

</View>
</View>):(null)}
<View style={{paddingTop:5}}>
<Text style={( principalSourceEau2.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q4. </Text>Quelle est la principale source d'approvisionnement en eau de boisson du ménage en saison pluvieuse ? *</Text>

<SelectList
      dropdownTextStyles={styles.drop}
save={'key'}
  maxHeight={340}
  inputStyles={styles.selectT}
  defaultOption={defaultSourceEau2}
  setSelected={(value)=>{  setPrincipalSourceEau2(value)   }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner une source"}
            data={dataSourceEau}
      />

</View>

{principalSourceEau.includes("10#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={principalSourceEauAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setPrincipalSourceEau("10#Autre/"+value)
    setPrincipalSourceEauAutre(value)
  }}
  
  /></View>
  
 ):(null)}


 {agence=="ISSP"?(<View>{(principalSourceEau=="7#Robinet"|| principalSourceEau=="8#Eau en bouteille/sachet" ||principalSourceEau=="6#Fontaine publique"||principalSourceEau=="5#Forage"||principalSourceEau=="4#Puits busé ordinaire équipé d'un système de pompage" || principalSourceEau=="9#Bidon d'eau")?(
<View style={{paddingTop:5}}>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q5. </Text>Le ménage a t-il acces à l'eau potable en saison sèche ?  </Text>
<TextInput 
editable={false}
placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  value='OUI'
  />
</View>):(<View style={{paddingTop:5}}>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q5. </Text>Le ménage a t-il acces à l'eau potable en saison sèche ? *</Text>
<TextInput 
editable={false}
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  value='NON'
  />

</View>)}</View>):(null)
 
}


{principalSourceEau2.includes("10#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={principalSourceEau2Autre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setPrincipalSourceEau2("10#Autre/"+value)
    setPrincipalSourceEau2Autre(value)
  }}
  
  /></View>
  
 ):(null)}



{(principalSourceEau2=="7#Robinet" || principalSourceEau2=="9#Bidon d'eau" ||principalSourceEau2=="8#Eau en bouteille/sachet"||principalSourceEau2=="6#Fontaine publique"||principalSourceEau2=="5#Forage"||principalSourceEau2=="4#Puits busé ordinaire équipé d'un système de pompage")?(
<View style={{paddingTop:5}}>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q6. </Text>Le ménage a t-il acces à l'eau potable en saison pluvieuse ? *</Text>
<TextInput 


editable={false}
  
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  value='OUI'
  
 
  
  />
{/*<SelectList
      dropdownTextStyles={styles.drop}
save={'key'}
  maxHeight={340}

  defaultOption={dataAccess1[0]}
  setSelected={(value)=>{  setAccss2(value)   }}
       boxStyles={styles.select}
       
           placeholder={"Le ménage a t-il acces à l'eau potable en saison pluvieuse ? *"}
            data={dataAccess1}
/>*/}

</View>):(<View style={{paddingTop:5}}>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q6. </Text>Le ménage a t-il acces à l'eau potable en saison pluvieuse ? *</Text>
<TextInput 


 editable={false}
  
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  value='NON'
  
 
  
  />
{/*<SelectList
      dropdownTextStyles={styles.drop}
save={'key'}
  maxHeight={340}

  defaultOption={dataAccess2[0]}
  setSelected={(value)=>{  setAccss2(value)   }}
       boxStyles={styles.select}
       
           placeholder={"Le ménage a t-il acces à l'eau potable en saison pluvieuse ? *"}
            data={dataAccess2}
/>*/}

</View>)}
<Dialog.Container visible={zone} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr ? Ce choix n'est pas conforme à la zone de résidence précedemment choisie
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setZone(false)
        customAlert("Donc veuillez rectifier")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setZone(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>


    <Dialog.Container visible={nature} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr ? La collecte se passe en milieu urbain
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setNature(false)
        customAlert("Donc veuillez rectifier")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setNature(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>

{agence=="ISSP"?(<View><View style={{paddingTop:5}}>
<Text style={( natureMurBatimentPrincipal.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q7. </Text>Quelle est la nature des murs du bâtiment principal ? *</Text>

<SelectList
save={'key'}
dropdownTextStyles={styles.drop}
inputStyles={styles.selectT}
  maxHeight={200}
  defaultOption={defaultNatureMur}
  setSelected={(value)=>{
    
    setNatureMurBatimentPrincipal(value)
    if(( value=="4#Banco amelioré" || value=="5#Banco(briques de terre)" || value=="6#Paille") && (typeLogementBatimenePrincipal=="1#Immeuble / appartement")){
      customAlert("Reponse non acceptée","Veuillez rectifier")
      setNatureMurBatimentPrincipal("")
      

    }

    else if(( value=="4#Banco amelioré" || value=="5#Banco(briques de terre)" || value=="6#Paille") && (typeLogementBatimenePrincipal=="2#Villa")){
      setLogemt(true)

    }

    else if((value=="6#Paille") && (typeLogementBatimenePrincipal=="2#Villa")){
      customAlert("Reponse non acceptée","Veuillez rectifier")
      setNatureMurBatimentPrincipal("")
      
    }
   
    else if((value=="6#Paille") && (typeLogementBatimenePrincipal=="3#Maison individuelle simple" ||typeLogementBatimenePrincipal=="4#Bâtiment à plusieurs logements(celibaterium)")){
      customAlert("Reponse non acceptée","Veuillez rectifier")
      setNatureMurBatimentPrincipal("")
      
    }
  
  }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner la nature"}
            data={dataNatureMur}
      />
</View>








{natureMurBatimentPrincipal.includes("7#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={natureMurBatimentPrincipalAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setNatureMurBatimentPrincipal("7#Autre/"+value)
    setNatureMurBatimentPrincipalAutre(value)
  }}
  
  /></View>
  
 ):(null)}

 

<View style={{paddingTop:5}}>
<Text style={( natureToitureBatimentPrincipal.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q8. </Text>Quelle est la nature de la toiture du bâtiment principal ? *</Text>

<SelectList
save={'key'}
defaultOption={defaultNatureToiture}
  maxHeight={250}
  dropdownTextStyles={styles.drop}
  inputStyles={styles.selectT}
  setSelected={(value)=>{
    setNatureToitureBatimentPrincipal(value)
    if(value=='6'){setAffAutre(true)}else{setAffAutre(false)}

    if((value=="1#Paille/chaune" || value=="2#Terre") && (typeLogementBatimenePrincipal=="1#Immeuble / appartement" || typeLogementBatimenePrincipal=="2#Villa")){
      customAlert("Reponse non acceptée","Veuillez rectifier")
      setNatureToitureBatimentPrincipal("")

    }

    else if((value=="3#Tôle") && (typeLogementBatimenePrincipal=="1#Immeuble / appartement")){
      setLogemt(true)

    }

    else if((value=="4#Dale" || value=="5#Tuile") && (typeLogementBatimenePrincipal=="5#Maison traditionnelle")){
      customAlert("Reponse non acceptée","Veuillez rectifier")
      setNatureToitureBatimentPrincipal("")

    }
  }}

       boxStyles={styles.select}
       
           placeholder={"Selectionner la nature"}
            data={dataNatureToiture}
      />
</View>
{affAutre?(
<View>
<Text style={styles.tText}>Préciser la nature de la toiture du bâtiment principal *</Text>
<TextInput 
value={natureToiturePre}
  placeholder='Préciser la nature de la toiture du bâtiment principal' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setNatureToiturePre(value)
    setNatureToitureBatimentPrincipal("6#Autre/"+value)
  }}
  /></View>
  
 ):(console.log(''))}
<View style={{paddingTop:5}}>
<Text style={( natureSol.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q9. </Text>Quelle est la nature (revêtement) du sol du bâtiment principal ? *</Text>

<SelectList
save={'key'}
dropdownTextStyles={styles.drop}
defaultOption={defaultNatureSol}
inputStyles={styles.selectT}
  maxHeight={250}
  setSelected={(value)=>{
    setNatureSol(value)
    if(value=='6'){setAffSol(true)}else{setAffSol(false)}
    if((value=="1#Terre battue" || value=="2#Sable") && (typeLogementBatimenePrincipal=="1#Immeuble / appartement" || typeLogementBatimenePrincipal=="2#Villa")){
      setLogemt(true)

    }
    else if((value=="4#Carreau" || value=="5#Moquette") && (typeLogementBatimenePrincipal=="5#Maison traditionnelle")){
      setLogemt(true)

    }
  }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner la nature"}
            data={dataNaturSol}
      />
</View>
{affSol?(
  <View>
<Text style={styles.tText}>Préciser la nature (revêtement) du sol du bâtiment principal *</Text>
<TextInput 
value={natureSolPre}
  placeholder='Préciser la nature (revêtement) du sol du bâtiment principal' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setNatureSol("6#Autre/"+value)
    setNatureSolPre(value)
  }}
  /></View>
):(console.log(''))}


  


 
 <View style={{paddingTop:5}}>
 <Text style={( principalModeEclairage.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q10. </Text>Quel est le principal mode d’éclairage utilisé ? *</Text>

 <SelectList
defaultOption={defaultModeEclairage}
save={'key'}
dropdownTextStyles={styles.drop}
inputStyles={styles.selectT}
  maxHeight={370}
  setSelected={(value)=>
    {setPrincipalModeEclairage(value)
      if(zoneResidence=="2#Non lotie" && (value=="3#Electricité réseau")){
        setZone(true)
       }


       else if(typeLogementBatimenePrincipal=="1#Immeuble / appartement" &&
        (value=="1#Lampe à huile/pétrole" || value=="2#Lampe à ga" || value=="6#Bougie" || value=="7#Lampe chargeable/batterie" || value=="8#Torche à pile/Lampe à pile"))
       {
        setLogemt(true)
       }
    }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner le principal mode d’éclairage"}
            data={dataModeEclairage}
      />

</View>
{principalModeEclairage.includes("10#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={principalModeEclairageAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setPrincipalModeEclairage("10#Autre/"+value)
    setPrincipalModeEclairageAutre(value)
  }}
  
  /></View>
  
 ):(null)}
<View style={{paddingTop:5}}>
<Text style={( typeAisance.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q11. </Text>Quel est le type d’aisance utilisé principalement par le ménage ? *</Text>

<SelectList
inputStyles={styles.selectT}
defaultOption={defaultTypeAisance}
save={'key'}
dropdownTextStyles={styles.drop}
  maxHeight={650}
  setSelected={(value)=>{
    if((value=="7#La nature" && zoneResidence=="1#Lotie" )){
      setNature(true)

    }
    else if(value=="1#Latrine à chasse manuelle" && typeLogementBatimenePrincipal=="3#Maison individuelle simple"){
  setLogemt(true)
    }
    setTypeAisance(value)
  }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner le type d’aisance"}
          
                          
            data={dataTypeAisance}
      />

</View>
{typeAisance.includes("8#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={typeAisanceAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setTypeAisance("8#Autre/"+value)
    setTypeAisanceAutre(value)
  }}
  
  /></View>
  
 ):(null)}
</View>):(null)

 }

{ agence=="ISSP"? (<View><View style={{paddingTop:5}}>
<Text style={( statutOcupationLogement.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q12. </Text>Quel est le statut d’occupation du logement ? *</Text>

<SelectList
inputStyles={styles.selectT}
defaultOption={defaultStatutOccupation}
      dropdownTextStyles={styles.drop}
save={'key'}
  maxHeight={350}
  setSelected={(value)=>{setStatutOcupationLogement(value)}}
       boxStyles={styles.select}
       
           placeholder={"Selectionner le statut"}
            data={dataStatutOccupation}
      />

</View>

{statutOcupationLogement.includes("7#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={statutOcupationLogementAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setStatutOcupationLogement("7#Autre/"+value)
    setStatutOcupationLogementAutre(value)
  }}
  
  /></View>
  
 ):(null)}</View>):(null)}



{agence=="ISSP"? (<View><View style={{paddingTop:5}}>
<Text style={( sourceEnergieCuisine.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q13. </Text>Quelle est la principale source d’énergie (combustible) utilisée pour faire la cuisine? *</Text>

<SelectList
save={'key'}
  maxHeight={350}
  inputStyles={styles.selectT}
  defaultOption={defaultSourceEnergie}
  dropdownTextStyles={styles.drop}
  setSelected={(value)=>{
    setSourceEnergieCuisine(value)
    auth?.sourceCuisineEdit(value)


  if((typeLogementBatimenePrincipal=="1#Immeuble / appartement" || typeLogementBatimenePrincipal=="2#Villa") &&
    (value=="1#Bois ramassé" || value=="2#Bois acheté"))
   {
    setLogemt(true)
   }

   else if (value=="5#Electricité" && zoneResidence=="2#Non lotie"){
    setZone(true)
   }
  
  }}
       boxStyles={styles.select}
       
           placeholder={"Selectionner la principale source"}
            data={dataSourceEnergie}
      />

</View>
{sourceEnergieCuisine.includes("6#Autres")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={sourceEnergieCuisineAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setSourceEnergieCuisine("6#Autres/"+value)
    setSourceEnergieCuisineAutre(value)
  }}
  
  /></View>
  
 ):(null)}
<View style={{paddingTop:5}}>
{(Number(nbPieceLogement)==1 && typeLogementBatimenePrincipal=="2#Villa")?(<Text style={ [styles.tText,{color:'red'}]}>Une villa doit pas avoir une pièce</Text>):(null)}
<Text style={( nbPieceLogement.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q14. </Text>Quel est le nombre de pièces du logement ? *</Text>

<TextInput 

value={nbPieceLogement}
  placeholder='Quel est le nombre de pièces du logement ?' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  keyboardType='numeric'
  onChangeText={
    (value)=>{
      resetTimer()
      if(value.length>0){

        /* 
          { key: '1#Immeuble / appartement', value: 'Immeuble / appartement' },
          { key: '2#Villa', value: 'Villa' },
          { key: '3#Maison individuelle simple', value: 'Maison individuelle simple' },
          { key: '4#Bâtiment à plusieurs logements(celibaterium)', value: 'Bâtiment à plusieurs logements(celibaterium)' },
          { key: '5#Maison traditionnelle', value: 'Maison traditionnelle' }
        */
        
                if(Number(value)>20 && typeLogementBatimenePrincipal=="1#Immeuble / appartement"){
                  setPieceNb(true)
                  setNbPieceLogement(value)
                  
                }

                if(Number(value)<4 && typeLogementBatimenePrincipal=="1#Immeuble / appartement"){
                 customAlert("Incoherence","Pour un immeuble ce nombre n'est pas conforme")
                  setNbPieceLogement("")
                  
                }
                if (Number(value)<3 && typeLogementBatimenePrincipal=="2#Villa"){
                  customAlert("Incoherence","Pour une villa ce nombre n'est pas conforme")
                  setNbPieceLogement("")
                  
                }
                else  if(Number(value)>5 && typeLogementBatimenePrincipal=="2#Villa"){
                  setPieceNb(true)
                  setNbPieceLogement(value)
                  
                }
                else  if(Number(value)>5 && (typeLogementBatimenePrincipal=="3#Maison individuelle simple" || typeLogementBatimenePrincipal=="4#Bâtiment à plusieurs logements(celibaterium)" || typeLogementBatimenePrincipal=="5#Maison traditionnelle")){
                  setPieceNb(true)
                  setNbPieceLogement(value)
                  
                }
                else if(Number(value)<1){
                  customAlert("Le nombre de pieces doit être suppérieur ou égal à 1")
                  setNbPieceLogement('')
                }
                
              else  {
                setNbPieceLogement(value)
              }
              }
              else{
                setNbPieceLogement(value)
              }
  }
}
  
  />
    {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

<View style={{paddingTop:5}}>
    <Text style={( ordure.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S4Q15. </Text>
      Comment votre ménage se débarrasse-t-il de ses ordures ménagères * ?</Text>

      <SelectList
      save={'key'}
      defaultOption={defaultOrdure}
      maxHeight={200}
      inputStyles={styles.selectT}
      setSelected={(value)=>{setOrdure(value)}}
      boxStyles={styles.select}
      placeholder={"Selectionner le moyen utilisé"}
      data={dataOrdure}
      dropdownTextStyles={styles.drop}
      />

</View>
{ordure.includes("6#Autre")?(<View>

<TextInput 
  placeholder='Préciser' 
  value={ordureAutre}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    resetTimer()
    setOrdureAutre(value)
    setOrdure("6#Autre/"+value)
   
  }}
  
  /></View>
  
 ):(null)}


</View></View>):(null)
}

{pieceNb?(<View>
    <Dialog.Container visible={pieceNb} >
      <Dialog.Title>DEMANDE DE CONFIRMATION</Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr que c'est vraiment {nbPieceLogement} pièces ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setPieceNb(false)
        customAlert("Donc veuillez rectifier le nombre")
        setNbPieceLogement('')
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setPieceNb(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>
  </View>):(null)}
   

  <Dialog.Container visible={logemt} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr ? Ce choix n'est pas conforme au type de logement précedemment choisi
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setLogemt(false)
        customAlert("Donc veuillez rectifier")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setLogemt(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>

<View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:1,width:'90%'}}>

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
  
  let accSeche="2#Non"
  let accPlu="2#Non"
  if(principalSourceEau=="7#Robinet"||principalSourceEau=="6#Fontaine publique"||principalSourceEau=="5#Forage"||principalSourceEau=="4#Puits busé ordinaire équipé d'un système de pompage"){
    accSeche="1#Oui"
  }
  if(principalSourceEau2=="7#Robinet"||principalSourceEau2=="6#Fontaine publique"||principalSourceEau2=="5#Forage"||principalSourceEau2=="4#Puits busé ordinaire équipé d'un système de pompage"){
    accPlu="1#Oui"
  }



  let exist:any=[]
   const key:any=await getRealmKey2()
      let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
       exist=realm.objects("section4").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
      //  console.log("section4 existante type logement",exist[0].typeLogementBatimenePrincipal)
      
        realm.write(() => {

          exist[0].zoneResidence=zoneResidence,
          exist[0].typeLogementBatimenePrincipal=typeLogementBatimenePrincipal,
          exist[0].natureMurBatimentPrincipal=natureMurBatimentPrincipal,
          exist[0].natureToitureBatimentPrincipal=natureToitureBatimentPrincipal,
          exist[0].natureSol=natureSol,
          exist[0].principalModeEclairage=principalModeEclairage,
          exist[0].typeAisance=typeAisance,
          exist[0].statutOcupationLogement=statutOcupationLogement,
          exist[0].sourceEnergieCuisine=sourceEnergieCuisine,
          exist[0].nbPieceLogement=nbPieceLogement,
          exist[0].principalSourceEauSaisonSeche=principalSourceEau,
          exist[0].principalSourceEauSaisonPluvieuse=principalSourceEau2,
          exist[0].accessEauPotableSaisonSeche=accSeche,
          exist[0].accessEauPotableSaisonPluvieuse=accPlu,
          exist[0].ordure=ordure

          
         
         
          
         
        }
    
          
     
     )
    
      //customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section4', {
            numeroMenage:auth?.menageCourant.code,
            zoneResidence:zoneResidence,
            typeLogementBatimenePrincipal:typeLogementBatimenePrincipal,
            natureMurBatimentPrincipal:natureMurBatimentPrincipal,
            natureToitureBatimentPrincipal:natureToitureBatimentPrincipal,
            natureSol:natureSol,
            principalModeEclairage:principalModeEclairage,
            typeAisance:typeAisance,
            statutOcupationLogement:statutOcupationLogement,
            sourceEnergieCuisine:sourceEnergieCuisine,
            nbPieceLogement:nbPieceLogement,
            principalSourceEauSaisonSeche:principalSourceEau,
            principalSourceEauSaisonPluvieuse:principalSourceEau2,
            accessEauPotableSaisonSeche:accSeche,
            accessEauPotableSaisonPluvieuse:accPlu,
            ordure:ordure
      
           
          })
          ; 
        })
      
    
      }
      realm.close()
  navigation.navigate('Membres du ménage (2/2)')}}>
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
       exist=realm.objects("section4").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
        console.log("section4 existante type logement",exist[0].typeLogementBatimenePrincipal)
      
        realm.write(() => {

          exist[0].zoneResidence=zoneResidence,
          exist[0].typeLogementBatimenePrincipal=typeLogementBatimenePrincipal,
          exist[0].principalSourceEau=principalSourceEau,
          exist[0].natureMurBatimentPrincipal=natureMurBatimentPrincipal,
          exist[0].natureToitureBatimentPrincipal=natureToitureBatimentPrincipal,
          exist[0].natureSol=natureSol,
          exist[0].principalModeEclairage=principalModeEclairage,
          exist[0].typeAisance=typeAisance,
          exist[0].statutOcupationLogement=statutOcupationLogement,
          exist[0].sourceEnergieCuisine=sourceEnergieCuisine,
          exist[0].nbPieceLogement=nbPieceLogement

          
         
         
          
         
        }
    
          
     
     )
    
      customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section4', {
            numeroMenage:auth?.menageCourant.code,
            zoneResidence:zoneResidence,
            typeLogementBatimenePrincipal:typeLogementBatimenePrincipal,
            principalSourceEau:principalSourceEau,
            natureMurBatimentPrincipal:natureMurBatimentPrincipal,
            natureToitureBatimentPrincipal:natureToitureBatimentPrincipal,
            natureSol:natureSol,
            principalModeEclairage:principalModeEclairage,
            typeAisance:typeAisance,
            statutOcupationLogement:statutOcupationLogement,
            sourceEnergieCuisine:sourceEnergieCuisine,
            nbPieceLogement:nbPieceLogement
      
           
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
  let accSeche="2#Non"
  let accPlu="2#Non"
  if(principalSourceEau=="7#Robinet"||principalSourceEau=="6#Fontaine publique"||principalSourceEau=="5#Forage"||principalSourceEau=="4#Puits busé ordinaire équipé d'un système de pompage"){
    accSeche="1#Oui"
  }
  if(principalSourceEau2=="7#Robinet"||principalSourceEau2=="6#Fontaine publique"||principalSourceEau2=="5#Forage"||principalSourceEau2=="4#Puits busé ordinaire équipé d'un système de pompage"){
    accPlu="1#Oui"
  }



  let exist:any=[]
   const key:any=await getRealmKey2()
      let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
       exist=realm.objects("section4").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
        //console.log("section4 existante type logement",exist[0].typeLogementBatimenePrincipal)
      
        realm.write(() => {

          exist[0].zoneResidence=zoneResidence,
          exist[0].typeLogementBatimenePrincipal=typeLogementBatimenePrincipal,
          exist[0].natureMurBatimentPrincipal=natureMurBatimentPrincipal,
          exist[0].natureToitureBatimentPrincipal=natureToitureBatimentPrincipal,
          exist[0].natureSol=natureSol,
          exist[0].principalModeEclairage=principalModeEclairage,
          exist[0].typeAisance=typeAisance,
          exist[0].statutOcupationLogement=statutOcupationLogement,
          exist[0].sourceEnergieCuisine=sourceEnergieCuisine,
          exist[0].nbPieceLogement=nbPieceLogement,
          exist[0].principalSourceEauSaisonSeche=principalSourceEau,
          exist[0].principalSourceEauSaisonPluvieuse=principalSourceEau2,
          exist[0].accessEauPotableSaisonSeche=accSeche,
          exist[0].accessEauPotableSaisonPluvieuse=accPlu,
          exist[0].ordure=ordure

          
         
         
          
         
        }
    
          
     
     )
    
      //customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section4', {
            numeroMenage:auth?.menageCourant.code,
            zoneResidence:zoneResidence,
            typeLogementBatimenePrincipal:typeLogementBatimenePrincipal,
            natureMurBatimentPrincipal:natureMurBatimentPrincipal,
            natureToitureBatimentPrincipal:natureToitureBatimentPrincipal,
            natureSol:natureSol,
            principalModeEclairage:principalModeEclairage,
            typeAisance:typeAisance,
            statutOcupationLogement:statutOcupationLogement,
            sourceEnergieCuisine:sourceEnergieCuisine,
            nbPieceLogement:nbPieceLogement,
            principalSourceEauSaisonSeche:principalSourceEau,
            principalSourceEauSaisonPluvieuse:principalSourceEau2,
            accessEauPotableSaisonSeche:accSeche,
            accessEauPotableSaisonPluvieuse:accPlu,
            ordure:ordure
      
           
          })
          ; 
        })
        realm.close()
    
      }
   customAlert("Sauvegarde effectué")

 // navigation.navigate("Moyen d'existence (1/2)")
  }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>



<TouchableOpacity
style={((agence=="ISSP" && zoneResidence.length==0)||
(agence=="ISSP" && typeLogementBatimenePrincipal.length==0)||
(agence=="ISSP" && (principalSourceEau.length==0|| ordure.length==0||(principalSourceEau=="10#Autre" && principalSourceEauAutre.length==0)|| (ordure=="6#Autre" && ordureAutre.length==0)))||
 principalSourceEau2.length==0|| 
 (principalSourceEau2=="10#Autre" && principalSourceEau2Autre.length==0)||
 (agence=="ISSP" &&((natureMurBatimentPrincipal=="7#Autre" && natureMurBatimentPrincipalAutre.length==0)||natureMurBatimentPrincipal.length==0||  (natureToitureBatimentPrincipal=="6" && natureToiturePre.length==0)||natureToitureBatimentPrincipal.length==0||natureSol.length==0||  (natureSol=="6" && natureSolPre.length==0)||principalModeEclairage.length==0||typeAisance.length==0))||

 (agence=="ISSP" &&(sourceEnergieCuisine.length==0||nbPieceLogement.length==0 ||(typeLogementBatimenePrincipal=="6#Autres" && autreTypeLogementBatimenePrincipal.length==0)))||
 
 
 (agence=="ISSP" &&( statutOcupationLogement.length==0||(statutOcupationLogement=="7#Autre" && statutOcupationLogementAutre.length==0)))||


 (agence=="ISSP" &&
  ((principalModeEclairage=="10#Autre" && principalModeEclairageAutre.length==0)||
  (typeAisance=="8#Autre" && typeAisanceAutre.length==0)||
 
  (sourceEnergieCuisine=="6#Autres" && sourceEnergieCuisineAutre.length==0))))?{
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
  (agence=="ISSP" && zoneResidence.length==0)||
  (agence=="ISSP" && typeLogementBatimenePrincipal.length==0)||
  (agence=="ISSP" && (principalSourceEau.length==0|| ordure.length==0||(principalSourceEau=="10#Autre" && principalSourceEauAutre.length==0)|| (ordure=="6#Autre" && ordureAutre.length==0)))||
   principalSourceEau2.length==0|| 
   (principalSourceEau2=="10#Autre" && principalSourceEau2Autre.length==0)||
   (agence=="ISSP" &&((natureMurBatimentPrincipal=="7#Autre" && natureMurBatimentPrincipalAutre.length==0)||natureMurBatimentPrincipal.length==0||  (natureToitureBatimentPrincipal=="6" && natureToiturePre.length==0)||natureToitureBatimentPrincipal.length==0||natureSol.length==0||  (natureSol=="6" && natureSolPre.length==0)||principalModeEclairage.length==0||typeAisance.length==0))||
  
   (agence=="ISSP" &&(sourceEnergieCuisine.length==0||nbPieceLogement.length==0 ||(typeLogementBatimenePrincipal=="6#Autres" && autreTypeLogementBatimenePrincipal.length==0)))||
   
   
   (agence=="ISSP" &&( statutOcupationLogement.length==0||(statutOcupationLogement=="7#Autre" && statutOcupationLogementAutre.length==0)))||
  
  
   (agence=="ISSP" &&
    ((principalModeEclairage=="10#Autre" && principalModeEclairageAutre.length==0)||
    (typeAisance=="8#Autre" && typeAisanceAutre.length==0)||
   
    (sourceEnergieCuisine=="6#Autres" && sourceEnergieCuisineAutre.length==0)))
  }

onPress={async ()=>{
  setChargement(true)
  let accSeche="2#Non"
  let accPlu="2#Non"
  if(principalSourceEau=="8#Eau en sachet"||principalSourceEau=="7#Robinet"||principalSourceEau=="6#Fontaine publique"||principalSourceEau=="5#Forage"||principalSourceEau=="4#Puits busé ordinaire équipé d'un système de pompage"){
    accSeche="1#Oui"
  }
  if(principalSourceEau2=="8#Eau en sachet"||principalSourceEau2=="7#Robinet"||principalSourceEau2=="6#Fontaine publique"||principalSourceEau2=="5#Forage"||principalSourceEau2=="4#Puits busé ordinaire équipé d'un système de pompage"){
    accPlu="1#Oui"
  }



  let exist:any=[]
   const key:any=await getRealmKey2()
      let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
       exist=realm.objects("section4").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
       // console.log("section4 existante type logement",exist[0].typeLogementBatimenePrincipal)
      
        realm.write(() => {

          exist[0].zoneResidence=zoneResidence,
          exist[0].typeLogementBatimenePrincipal=typeLogementBatimenePrincipal,
          exist[0].natureMurBatimentPrincipal=natureMurBatimentPrincipal,
          exist[0].natureToitureBatimentPrincipal=natureToitureBatimentPrincipal,
          exist[0].natureSol=natureSol,
          exist[0].principalModeEclairage=principalModeEclairage,
          exist[0].typeAisance=typeAisance,
          exist[0].statutOcupationLogement=statutOcupationLogement,
          exist[0].sourceEnergieCuisine=sourceEnergieCuisine,
          exist[0].nbPieceLogement=nbPieceLogement,
          exist[0].principalSourceEauSaisonSeche=principalSourceEau,
          exist[0].principalSourceEauSaisonPluvieuse=principalSourceEau2,
          exist[0].accessEauPotableSaisonSeche=accSeche,
          exist[0].accessEauPotableSaisonPluvieuse=accPlu,
          exist[0].ordure=ordure

          
         
         
          
         
        }
    
          
     
     )
    
      //customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section4', {
            numeroMenage:auth?.menageCourant.code,
            zoneResidence:zoneResidence,
            typeLogementBatimenePrincipal:typeLogementBatimenePrincipal,
            natureMurBatimentPrincipal:natureMurBatimentPrincipal,
            natureToitureBatimentPrincipal:natureToitureBatimentPrincipal,
            natureSol:natureSol,
            principalModeEclairage:principalModeEclairage,
            typeAisance:typeAisance,
            statutOcupationLogement:statutOcupationLogement,
            sourceEnergieCuisine:sourceEnergieCuisine,
            nbPieceLogement:nbPieceLogement,
            principalSourceEauSaisonSeche:principalSourceEau,
            principalSourceEauSaisonPluvieuse:principalSourceEau2,
            accessEauPotableSaisonSeche:accSeche,
            accessEauPotableSaisonPluvieuse:accPlu,
            ordure:ordure
      
           
          })
          ; 
        })
        realm.close()
    
      }

    setChargement(false)
  navigation.navigate("Moyen d'existence (1/2)")}}>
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
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6FB',
  },
  select:{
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
  },
  tInput:{ 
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
  },
  tText:{
    color:'#0F172A',
    textAlign:'left',
    fontFamily:fonts.SemiBold,
    fontSize:14,
    marginBottom:6,
    marginTop:10,
    lineHeight:20,
  },
    checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginRight: 10,
  },

    selectT:{
    fontSize:15,
    fontFamily:fonts.Medium,
    color:'#0F172A',
  },
    checkbox: {
      alignSelf: 'center',
    },
    label: {
      margin: 8,
    },
    preview: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
      },
      drop:{
    color:'#475569',
    fontSize:14,
    fontFamily:fonts.Regular,
    width:'90%',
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
});

//make this component available to the app
export default Section4;
