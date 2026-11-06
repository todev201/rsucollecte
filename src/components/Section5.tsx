//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert, Button, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Input } from 'react-native-elements';
import { SelectList } from 'react-native-dropdown-select-list';
import { RadioButton } from 'react-native-paper';// create a component
import { fonts } from '../fonts';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
import SectionIntro from './ui/SectionIntro';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import CheckOption from './ui/CheckOption';
import Dialog from "react-native-dialog";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';

// create a component

Icon.loadFont();
const Section5 = ({navigation}) => {
      const resetTimer = useInactivity();

  const auth=useAuth()
  const [affAutre, setAffAutre] = useState(false)
  const [checked, setChecked] = useState('');
  const [aide, setAide]=useState(false)
  const [origineAides, setOrigineAides] = useState<string[]>([])

  const [isSelectedInstitutionnelle, setIsSelectedInstitutionnelle]=useState(false)
  const [isSelectedFamille, setIsSelectedFamille]=useState(false)
  const [isSelectedAutres, setIsSelectedAutres]=useState(false)
  const [famille, setFamille]=useState('')
  const [autres, setAutres]=useState('')
  const [institutionnelle, setInstitutionnelle]=useState('')
  const [autrePreciser, setAutrePreciser]=useState('')

  const [superficie, setSuperficie]=useState(false)

  const [chargement, setChargement] = useState(false);
  const [agence, setAgence] = useState('ISSP');


  const [superficieTerrePossedee, setSuperficieTerrePossedee] = useState('');
  const [superficieExploite, setSuperficieExploite] = useState('');
  const [superficieVivriere, setSuperficieVivriere] = useState('');
  const [superficieRente, setSuperficieRente] = useState('');
  const [nbRepasJour, setNbRepasJour] = useState('');
  const [aideRecu, setAideRecu] = useState('');
  const [origineAide, setOrigineAide] = useState('');
  const [defaultorigineAide, setDefaultorigineAide] = useState({key:'',value:''});

 
  const containsSpecialCharacter=(str)=> {
    return /[^A-Za-z0-9.]/.test(str);
  }

  const origineAideData=[
    { key: '1#Famille', value: 'Famille' },
    { key: '2#Institutionnelle', value: 'Institutionnelle' },
    { key: '3#Autre', value: 'Autre' },
    
    
]

const getAgence=async ()=>{
  let ag:any=  await AsyncStorage.getItem('agence')
  setAgence(ag)
}
const getData =async ()=>{
  const key :any=await getRealmKey2()
    let exist:any=[]
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
     exist=realm.objects("section5_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     if (exist.length>0) {
       //console.log("Section 5_1======>",exist[0])
       setSuperficieTerrePossedee(exist[0].superficieTerrePossedee)
       setSuperficieExploite(exist[0].superficieExploite)
       setSuperficieRente(exist[0].superficieRente)
       setSuperficieVivriere(exist[0].superficieVivriere)
       setNbRepasJour(exist[0].nbRepasJour)
      
       if (exist[0].aideRecu.includes("1#Oui")) {
        console.log(checked)
        setAideRecu("1#Oui")
         setChecked('first')
         let x9=origineAideData.filter(function(el){
          return el.key==exist[0].origineAide
        })
        //console.log("x1",x1[0])
        setDefaultorigineAide(x9[0])
        let value=exist[0].origineAide.split("-")
        let fa="1#Famille"
        let au="3#Autre"
        let ins="2#Institutionnelle"
        let testAutre=false
        for (let index = 0; index < value.length; index++) {
          if (value[index].includes(au)) {
            testAutre=true
            setIsSelectedAutres(true)
            setAutres(au)
            setAutrePreciser(value[index].split("/")[1]?.toUpperCase())
          }
          
        }
 
        if (value.includes(fa)) {
         setIsSelectedFamille(true)
         setFamille(fa)
       
       }
       if (value.includes(ins)) {
         setIsSelectedInstitutionnelle(true)
         setInstitutionnelle(ins)
        
       }
         
       }
       else if(exist[0].aideRecu.includes("2#Non")){
        setChecked('second')
        setAideRecu("2#Non")
        setIsSelectedAutres(false)
        setIsSelectedFamille(false)
        setIsSelectedInstitutionnelle(false)
        setAutrePreciser('')
       }else{
        setChecked('')
       }
     }
   realm.close()
}
  useEffect(()=>{
  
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

    getData()
  
  },[])




    return (
      <ScrollView>

<View style={styles.container}>
  <SectionIntro title="Moyens d'existence" subtitle="Terres, repas, aides reçues et activités du ménage." icon="linechart" eyebrow="Section 5 · 1/2" />

<Text style={( superficieTerrePossedee.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q1. </Text>Quelle est la superficie totale (ha)
   de 
  terres possédées 
  (exploitées ou non) par votre ménage ? *</Text>
  <TextInput 
  keyboardType='phone-pad'
  value={superficieTerrePossedee}
  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="0.00" && value!=="0.0" && value!=='0.' && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setSuperficieTerrePossedee('')
   }else{

    if(Number(value)>50){
      setSuperficie(true)
    }
    setSuperficieTerrePossedee(value)

   }
  
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
  <Text style={( superficieExploite.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q2. </Text>Quelle est la superficie totale (ha) exploitée par votre ménage ? C’est-à-dire qui rapporte un revenu quelconque (monétaire ou non monétaire)? *</Text>
  <TextInput 
  keyboardType='phone-pad'
  
  value={superficieExploite}
onChangeText={(value)=>{
  resetTimer()
if(value.length>0 && value!=='0' && value!=="0.00" && value!=="0.0" && value!=='0.' && !Number(value)){
  customAlert("Invalide","Ce nombre n'est pas valide")
  setSuperficieExploite('')
}else if (value.length>0 && ((Number(superficieVivriere)+Number(superficieRente))>Number(value))) {
    customAlert("Incoherence","Le total de la superficie en culture vivrière et en culture de rente depasse le total de la superficie des terres exploitées")
    setSuperficieExploite("")
  }
  else{
    setSuperficieExploite(value)

  }


  
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
  
  <Text style={( superficieVivriere.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q3. </Text>Quelle est la superficie totale (ha) de terres en cultures vivrières exploitée par votre ménage ? *</Text>
  <TextInput 
keyboardType='phone-pad'
  value={superficieVivriere}
  
  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="0.0" && value!=="0.00" && value!=='0.' && !Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setSuperficieVivriere("")
    }
    else{
      if ((Number(value)+Number(superficieRente))>Number(superficieExploite)) {
        customAlert("Incoherence","Le total de la superficie en culture vivrière et en culture de rente depasse le total de la superficie des terres exploitées")
        setSuperficieVivriere("")
      }else{
        setSuperficieVivriere(value)
      }
    }
   
   
  }}
  
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />


<Dialog.Container visible={superficie} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr de ce nombre ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setSuperficie(false)
        customAlert("Donc veuillez rectifier")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setSuperficie(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>
  
  <Text style={( superficieRente.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q4. </Text>Quelle est la superficie totale (ha) de terres en cultures de rente exploitée par votre ménage ? *</Text>
  <TextInput 
  keyboardType='phone-pad'
  value={superficieRente}
  onChangeText={(value)=>{
 resetTimer()
    if(value.length>0 && value!=='0' && value!=="0.0" && value!=="0.00" && value!=='0.' && !Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setSuperficieRente("")
    }else{
      if ((Number(value)+Number(superficieVivriere))>Number(superficieExploite)) {
        customAlert("Incoherence","Le total de la superficie en culture vivrière et en culture de rente depasse le total de la superficie des terres exploitées")
        setSuperficieRente("")
      } else {
        setSuperficieRente(value)
      }
    }
   
    }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
  
  <Text style={( nbRepasJour.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q5. </Text>Combien de repas les membres de votre ménage prennent par jour ? *</Text>

   <TextInput 
   keyboardType='numeric'
  onChangeText={(value)=>{
    resetTimer()
    if((value.length>0 &&  !Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setNbRepasJour("")
    }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setNbRepasJour("")

      }
    else if(value.length>0 &&( Number(value)>3 || Number(value)<1)){
      customAlert('Le nombre de repas doit ètre compris entre 1 et 3')
      setNbRepasJour("")
    }
    else {
       setNbRepasJour(value)
    }
  }}
  
  value={nbRepasJour}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<View style={{flexDirection:'row',width:'90%'}}>
    <Text style={( aideRecu.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q6. </Text>
    Vous est-il arrivé, au cours des 12 derniers mois, de recourir à des aides alimentaires ou monétaires pour satisfaire aux besoins essentiels (alimentaire,  éducation, santé...) des membres de votre ménage ? *
      </Text>


</View>
<View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:20}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setAideRecu('1#Oui')
          setChecked('first')}}
      />

      <Text style={{paddingLeft:10,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked === 'second' ? 'checked' : 'unchecked' }
        onPress={() => {
          setAideRecu('2#Non')
          setChecked('second')}}
      />

</View>




  
 {checked=='first' ? (
 <View style={{width:'90%'}}>
<Text style={(autres.length==0 && institutionnelle.length==0 && famille.length==0)?[styles.tText,{marginTop:10,color:'red'}]:[styles.tText,{marginTop:10,color:'black'}]}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q7. </Text>Quelle est l'origine de l'aide ?*</Text>
 
 <View style={{paddingTop:10,width:'100%',flexDirection:'row'}}>
  

      <CheckOption
          value={isSelectedFamille}
          onValueChange={(value)=>{
            setIsSelectedFamille(value)
            if(value==true){ setFamille("1#Famille") }
            else{ setFamille('') }
          }}
          label="Famille"
        />
        <CheckOption
          value={isSelectedInstitutionnelle}
          onValueChange={(value)=>{
            setIsSelectedInstitutionnelle(value)
            if(value==true){ setInstitutionnelle("2#Institutionnelle") }
            else{ setInstitutionnelle('') }
          }}
          label="Institutionnelle"
        />
    
  
{/* <SelectList
save={'key'}
  maxHeight={200}
  setSelected={(value)=>{ setOrigineAide(value) }   }
       boxStyles={styles.select}
       defaultOption={defaultorigineAide}
           placeholder={"Quelle est l’origine de l’aide ?"}
            data={origineAideData}
      />*/}
     
      </View>
      {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

      <View>
        <CheckOption
          value={isSelectedAutres}
          onValueChange={(value)=>{ setIsSelectedAutres(value) }}
          label="Autre"
        />

      {isSelectedAutres?( <View><TextInput
          placeholder='Préciser' 
          value={autrePreciser}
          placeholderTextColor={'black'}
          style={[styles.tInput2]}
          onChangeText={(value)=>{
            resetTimer()
            setAutrePreciser(value)
           setAutres("3#Autre/"+value)
  }}
  
  /></View>):(null)} 
       
      </View>
      </View>):(null)
      }



  
  
  

<View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:30,width:'90%'}}>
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
  
  if (aideRecu=="1#Oui") {
    if(famille.length>0){
      origineAides.push(famille)
    }
    if(institutionnelle.length>0){
      origineAides.push(institutionnelle)
    }
    if(autres.length>0){
      origineAides.push(autres)
    }
 
  }
  let aid=""
  if(origineAides.length==1){
    aid=origineAides[0]
  }
  else if(origineAides.length>1){
    aid=origineAides[0]
    for (let index = 1; index < origineAides.length; index++) {
      aid = aid+"-"+ origineAides[index];
      
    }
  }

  let exist:any=[]
  const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section5_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("section5_1 superficie terre possedee",exist[0].superficieTerrePossedee)
  
    realm.write(() => {

      exist[0].superficieTerrePossedee=superficieTerrePossedee,
      exist[0].superficieExploite=superficieExploite,
      exist[0].superficieVivriere=superficieVivriere,
      exist[0].superficieRente=superficieRente,
      exist[0].nbRepasJour=nbRepasJour,
      exist[0].aideRecu=aideRecu,
      exist[0].origineAide=aid

      
     
     
      
     
    }

      
 
 )

 // customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_1', {
        numeroMenage:auth?.menageCourant.code,
        superficieTerrePossedee:superficieTerrePossedee,
        superficieExploite:superficieExploite,
        superficieVivriere:superficieVivriere,
        superficieRente:superficieRente,
        nbRepasJour:nbRepasJour,
        aideRecu:aideRecu,
        origineAide:aid
  
       
      })
      ; 
    })
  

  }
  realm.close()
  setOrigineAides([])
  navigation.navigate('Logement,eau et assainissement')}}>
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
   exist=realm.objects("section5_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
    console.log("section5_1 superficie terre possedee",exist[0].superficieTerrePossedee)
  
    realm.write(() => {

      exist[0].superficieTerrePossedee=superficieTerrePossedee,
      exist[0].superficieExploite=superficieExploite,
      exist[0].superficieVivriere=superficieVivriere,
      exist[0].superficieRente=superficieRente,
      exist[0].nbRepasJour=nbRepasJour,
      exist[0].aideRecu=aideRecu,
      exist[0].origineAide=origineAide

      
     
     
      
     
    }

      
 
 )

  customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_1', {
        numeroMenage:auth?.menageCourant.code,
        superficieTerrePossedee:superficieTerrePossedee,
        superficieExploite:superficieExploite,
        superficieVivriere:superficieVivriere,
        superficieRente:superficieRente,
        nbRepasJour:nbRepasJour,
        aideRecu:aideRecu,
        origineAide:origineAide
  
       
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
paddingTop:10,
marginRight:10,
marginBottom:10,}}

onPress={async ()=>{



  if (aideRecu=="1#Oui") {
    if(famille.length>0){
      origineAides.push(famille)
    }
    if(institutionnelle.length>0){
      origineAides.push(institutionnelle)
    }
    if(autres.length>0){
      origineAides.push(autres)
    }
 
  }
  let aid=""
  if(origineAides.length==1){
    aid=origineAides[0]
  }
  else if(origineAides.length>1){
    aid=origineAides[0]
    for (let index = 1; index < origineAides.length; index++) {
      aid = aid+"-"+ origineAides[index];
      
    }
  }

  let exist:any=[]
  const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section5_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("section5_1 superficie terre possedee",exist[0].superficieTerrePossedee)
  
    realm.write(() => {

      exist[0].superficieTerrePossedee=superficieTerrePossedee,
      exist[0].superficieExploite=superficieExploite,
      exist[0].superficieVivriere=superficieVivriere,
      exist[0].superficieRente=superficieRente,
      exist[0].nbRepasJour=nbRepasJour,
      exist[0].aideRecu=aideRecu,
      exist[0].origineAide=aid

      
     
     
      
     
    }

      
 
 )

 // customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_1', {
        numeroMenage:auth?.menageCourant.code,
        superficieTerrePossedee:superficieTerrePossedee,
        superficieExploite:superficieExploite,
        superficieVivriere:superficieVivriere,
        superficieRente:superficieRente,
        nbRepasJour:nbRepasJour,
        aideRecu:aideRecu,
        origineAide:aid
  
       
      })
      ; 
    })
  

  }
  realm.close()
  
  /*auth?.section51Edit({
    superficieTerrePossedee:superficieTerrePossedee,
    superficieExploite:superficieExploite,
    superficieVivriere:superficieVivriere,
    superficieRente:superficieRente,
    nbRepasJour:nbRepasJour,
    aideRecu:aideRecu,
    origineAide:origineAide,
    couponMenage:auth?.menageCourant['coupon']

    
  })*/
 // navigation.navigate("Moyen d'existence (2/2)")
 setOrigineAides([])
 customAlert("Sauvegarde effectuée")



}
  }>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>





<TouchableOpacity
style={((aideRecu.length==0|| superficieExploite.length==0||checked.length==0||superficieRente.length==0||superficieTerrePossedee.length==0||superficieVivriere.length==0||( isSelectedAutres && autrePreciser?.length==0)||nbRepasJour.length==0)||(aideRecu=="1#Oui" && (famille.length==0 && institutionnelle.length==0 && autres.length==0)))?{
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
disabled={(aideRecu.length==0|| superficieExploite.length==0||checked.length==0||superficieRente.length==0|| (isSelectedAutres && autrePreciser?.length==0)||superficieTerrePossedee.length==0||superficieVivriere.length==0||nbRepasJour.length==0)||(aideRecu=="1#Oui" && (famille.length==0 && institutionnelle.length==0 && autres.length==0))}

onPress={async ()=>{
  setChargement(true)


  if (aideRecu=="1#Oui") {
    if(famille.length>0){
      origineAides.push(famille)
    }
    if(institutionnelle.length>0){
      origineAides.push(institutionnelle)
    }
    if(autres.length>0){
      origineAides.push(autres)
    }
 
  }
  let aid=""
  if(origineAides.length==1){
    aid=origineAides[0]
  }
  else if(origineAides.length>1){
    aid=origineAides[0]
    for (let index = 1; index < origineAides.length; index++) {
      aid = aid+"-"+ origineAides[index];
      
    }
  }

  let exist:any=[]
  const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section5_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("section5_1 superficie terre possedee",exist[0].superficieTerrePossedee)
  
    realm.write(() => {

      exist[0].superficieTerrePossedee=superficieTerrePossedee,
      exist[0].superficieExploite=superficieExploite,
      exist[0].superficieVivriere=superficieVivriere,
      exist[0].superficieRente=superficieRente,
      exist[0].nbRepasJour=nbRepasJour,
      exist[0].aideRecu=aideRecu,
      exist[0].origineAide=aid

      
     
     
      
     
    }

      
 
 )

 // customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_1', {
        numeroMenage:auth?.menageCourant.code,
        superficieTerrePossedee:superficieTerrePossedee,
        superficieExploite:superficieExploite,
        superficieVivriere:superficieVivriere,
        superficieRente:superficieRente,
        nbRepasJour:nbRepasJour,
        aideRecu:aideRecu,
        origineAide:aid
  
       
      })
      ; 
    })
    realm.close()

  }

  
  auth?.section51Edit({
    superficieTerrePossedee:superficieTerrePossedee,
    superficieExploite:superficieExploite,
    superficieVivriere:superficieVivriere,
    superficieRente:superficieRente,
    nbRepasJour:nbRepasJour,
    aideRecu:aideRecu,
    origineAide:origineAide,
    couponMenage:auth?.menageCourant['coupon']

    
  })
  setChargement(false)
  setOrigineAides([])

  if(agence=="ISSP"){
    navigation.navigate("Moyen d'existence (2/2)")

  }
  else{
    navigation.navigate("Possession de bien par le ménage (1/2)")

  }



}
  }>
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
    checkbox: {
      alignSelf: 'center',backgroundColor:'black'
    },
    label3: {
    color:'#0F172A',
    fontFamily:fonts.SemiBold,
    fontSize:14,
    marginLeft:6,
  },
    checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginRight: 10,
  },
    tInput2:{ borderBottomWidth:1,
     width:200,
      marginTop:10,
      borderRadius:5,
      marginBottom:12,
    backgroundColor:'white',color:'black'},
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
});

//make this component available to the app
export default Section5;
