//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert, Button, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Input } from 'react-native-elements';
import { RadioButton } from 'react-native-paper';// create a component
import { MultipleSelectList, SelectList } from 'react-native-dropdown-select-list';
import SelectionMultiple2 from './MultiSelect2';
import SelectionMultiple3 from './MultiSelect3';
import { fonts } from '../fonts';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
import SectionIntro from './ui/SectionIntro';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import CheckBox from '@react-native-community/checkbox'
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';


const EDUC = [
  
  { value: 'Financière', key: '1#Financière' },

  { value: 'Distance', key: '2#Distance' },

  { value: 'Sécurité', key: '3#Sécurité' }, 

  { value: 'Autres', key: '4#Autres' }

 
];

const SANT = [
  
  { value: 'Financière', key: '1#Financière' },

  { value: 'Distance', key: '2#Distance' },

  { value: 'Sécurité', key: '3#Sécurité' }, 

  { value: 'Autres', key: '4#Autres' }

 
];
// create a component

Icon.loadFont();
const Section7 = ({navigation}) => {
      const resetTimer = useInactivity();


  const auth=useAuth()
  
  const [distanceE, setDistanceE] = useState('');
  const [securitaireE, setSecuriteE] = useState('');
  const [financiereE, setFinanciereE] = useState('');
  const [autreE, setAutreE] = useState('');

  const [distanceS, setDistanceS] = useState('');
  const [securitaireS, setSecuriteS] = useState('');
  const [financiereS, setFinanciereS] = useState('');
  const [autreS, setAutreS] = useState('');
  
  const [isSelectedFinanciereE, setIsSelectedFinanciereE] = useState(false);
  const [isSelectedDistanceE, setIsSelectedDistanceE] = useState(false);
  const [isSelectedSecuriteE, setIsSelectedSecuriteE] = useState(false);
  const [isSelectedAutresE, setIsSelectedAutresE] = useState(false);
  const [autrePreciserE, setAutrePreciserE] = useState('');

  const [isSelectedFinanciereS, setIsSelectedFinanciereS] = useState(false);
  const [isSelectedDistanceS, setIsSelectedDistanceS] = useState(false);
  const [isSelectedSecuriteS, setIsSelectedSecuriteS] = useState(false);
  const [isSelectedAutresS, setIsSelectedAutresS] = useState(false);
  const [autrePreciserS, setAutrePreciserS] = useState('');
  const [nomMutuelleSante, setNomMutuelleSante] = useState('');

  const [chargement, setChargement] = useState(false);


  const [affAutre, setAffAutre] = useState(false);

  const [checked, setChecked] = useState('');
  const [checked80, setChecked80] = useState('');
  const [checked21, setChecked21] = useState('');

  const [affAutreMembre, setAffAutreMembre] = useState(false);
  const [centreMembre, setCentreMembre] = useState('');
  const [tradiMembre, setTradiMembre] = useState('');
  const [autoMembre, setAutoMembre] = useState('');
  const [autreMembre, setAutreMembre] = useState('');


  const [centre, setCentre] = useState('');
  const [tradi, setTradi] = useState('');
  const [auto, setAuto] = useState('');
  const [autre, setAutre] = useState('');
  const [pas, setPas] = useState('');

  const [checked2, setChecked2] = useState('');
  const [checked3, setChecked3] = useState('');
  const [checked4, setChecked4] = useState('');

  const [checked5, setChecked5] = useState('');
  const [checked6, setChecked6] = useState('');
  const [checked7, setChecked7] = useState('');
  const [checked8, setChecked8] = useState('');

  const [checked9, setChecked9] = useState('second');
  const [checked10, setChecked10] = useState('second');
  const [checked11, setChecked11] = useState('second');
  const [checked12, setChecked12] = useState('second');
  const [pasEn, setPasEn] = useState(0);


  const [raisonEducation, setRaisonEducation] = useState<string[]>([]);
  const [raisonSante, setRaisonSante] = useState<string[]>([]);
  const [defaultSante, setdefaultSante] = useState({key:'',value:''});

  const [satisfactionBesionEducation, setSatisfactionBesionEducation] = useState('');
  const [satisfactionBesionSante, setSatisfactionBesionSante] = useState('');

  const [premierRecoursEnfantsAutre, setPremierRecoursEnfantAutre] = useState('');
  const [premierRecoursMembreAutre, setPremierRecoursMembreAutre] = useState('');
  const [premierRecoursMembre, setPremierRecoursMembre] = useState('');

  const [premierRecoursEnfants, setPremierRecoursEnfant] = useState('');
  const [mutuelleSante, setMutuelleSante] = useState('');
  const [assuranceMaladie, setAssuranceMaladie] = useState('');
  const [defaultRecours, setDefaulRecours] = useState({key:'',value:''});
  
  const [affMutuelle, setAffMutuelle] = useState(false);

     


  const getData=async ()=>{
      const key:any=await getRealmKey2()
       let exist:any=[]
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
     exist=realm.objects("section7").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     if (exist.length>0) {
       console.log("Section7=====>",exist[0])

       if (exist[0].satisfactionBesionEducation=="1#Oui") {
        setChecked("first")
        setChecked21("first")
        setChecked80("second")
        setIsSelectedAutresE(false)
        setIsSelectedDistanceE(false)
        setIsSelectedFinanciereE(false)
        setIsSelectedSecuriteE(false)
        setAutreE('')
        setAutrePreciserE('')
        setDistanceE('')
        setFinanciereE('')
        setSecuriteE('')
      }
      else if(exist[0].satisfactionBesionEducation=="3#Non concerné"){
        setChecked("second")
        setChecked80("first")
        setChecked21("first")
        setSatisfactionBesionEducation("3#Non concerné")
      }
      else if(exist[0].satisfactionBesionEducation=="2#Non"){
        setChecked("second")
        setChecked21("second")
        setChecked80("second")
        setSatisfactionBesionEducation("2#Non")
      }
      else{
        setChecked80("")
        setChecked("")
        setSatisfactionBesionEducation("")

      }
      if (exist[0].satisfactionBesionSante=="1#Oui") {
        setChecked2("first")
        setIsSelectedAutresS(false)
        setIsSelectedDistanceS(false)
        setIsSelectedFinanciereS(false)
        setIsSelectedSecuriteS(false)
        setAutreS('')
        setAutrePreciserS('')
        setDistanceS('')
        setFinanciereS('')
        setSecuriteS('')
      }
      else if (exist[0].satisfactionBesionSante=="2#Non"){
        setChecked2("second")
        setSatisfactionBesionSante("2#Non")
      }
      else{
        setChecked2("")
        setSatisfactionBesionSante("")
      }




      if (exist[0].mutuelleSante.includes("1#Oui")) {
        setChecked3("first")
        setMutuelleSante("1#Oui")
        setNomMutuelleSante(exist[0].nomMutuelleSante)
        setAffMutuelle(true)
      }
      else if(exist[0].mutuelleSante.includes("2#Non")){
        setChecked3("second")
        setMutuelleSante("2#Non")
        setNomMutuelleSante("")
        setAffMutuelle(false)


      }
      else{
        setChecked3("")
        setMutuelleSante("")

      }

      if (exist[0].assuranceMaladie.includes("1#Oui")) {
        setChecked4("first")
        setAssuranceMaladie("1#Oui")
      }
      else if(exist[0].assuranceMaladie.includes("2#Non")){
        setChecked4("second")
        setAssuranceMaladie("2#Non")

      }
      else{
        setChecked4("")
        setAssuranceMaladie("")

      }
      
       let x9=dataRecours.filter(function(el){
        return el.key==exist[0].premierRecoursEnfants
      })
      if(exist[0].premierRecoursEnfants=="1#Centre de santé"){
        setCentre('first')
        setTradi('second')
        setPas('second')
        setPremierRecoursEnfant("1#Centre de santé")
          setAuto('second')
          setAutre('second')  
      }
      else if(exist[0].premierRecoursEnfants=="2#Tradipraticien"){
        setTradi('first')
        setCentre('second')
        setPremierRecoursEnfant("2#Tradipraticien")
          setAuto('second')
          setAutre('second') 
          setPas('second')
      }
      else if(exist[0].premierRecoursEnfants=="5#Pas d'enfants de 0-5 ans"){
        setPas('first')
        setTradi('second')
        setCentre('second')
        setPremierRecoursEnfant("5#Pas d'enfants de 0-5 ans")
          setAuto('second')
          setAutre('second') 
      }
      else if(exist[0].premierRecoursEnfants=="3#Auto-médication"){
       
        setCentre('second')
        setTradi('second')
          setAuto('first')
          setPas('second')
          setPremierRecoursEnfant("3#Auto-médication")
          setAutre('second') 
      }
      else if(exist[0].premierRecoursEnfants.split("/")[0]=="4#Autres"){
        setAutre('first')
        setCentre('second')
        setPremierRecoursEnfant(exist[0].premierRecoursEnfants)
        setTradi('second')
          setAuto('second')
          setPas('second')
        
        setPremierRecoursEnfantAutre(exist[0].premierRecoursEnfants.split("-")[1])
      }
      else if (exist[0].premierRecoursEnfants==""){
        setAutre('second')
        setCentre('second')
        setPremierRecoursEnfant(exist[0].premierRecoursEnfants)
        setTradi('second')
          setAuto('second')
          setPas('second')
      }











      if(exist[0].premierRecoursMembre=="1#Centre de santé"){
        setCentreMembre('first')
        setTradiMembre('second')
      
        setPremierRecoursMembre("1#Centre de santé")
          setAutoMembre('second')
          setAutreMembre('second')  
      }
      else if(exist[0].premierRecoursMembre=="2#Tradipraticien"){
        setTradiMembre('first')
        setCentreMembre('second')
        setPremierRecoursMembre("2#Tradipraticien")
          setAutoMembre('second')
          setAutreMembre('second') 
        
      }
    
      else if(exist[0].premierRecoursMembre=="3#Auto-médication"){
       
        setCentreMembre('second')
        setTradiMembre('second')
          setAutoMembre('first')
         
          setPremierRecoursMembre("3#Auto-médication")
          setAutreMembre('second') 
      }
      else if(exist[0].premierRecoursMembre.split("/")[0]=="4#Autres"){
        setAutreMembre('first')
        setCentreMembre('second')
        setPremierRecoursMembre(exist[0].premierRecoursMembre)
        setTradiMembre('second')
          setAutoMembre('second')
        
        
        setPremierRecoursMembreAutre(exist[0].premierRecoursMembre.split("-")[1])
      }
      else if (exist[0].premierRecoursMembre==""){
        setAutreMembre('second')
        setCentreMembre('second')
        setPremierRecoursMembre(exist[0].premierRecoursMembre)
        setTradiMembre('second')
          setAutoMembre('second')
        
      }

















      //console.log("x1",x1[0])
      setDefaulRecours(x9[0])
      let value=exist[0].raisonsSante.split("-")
      let value2=exist[0].raisonsEduction.split('-')
     // console.log("valueeee===>",value)
let f="1#Financière"
let d="2#Distance"
let s="3#Sécurité"
let a="4#Autres"
if (value.includes(f)) {
  //setChecked5('first')
  setIsSelectedFinanciereS(true)
  setFinanciereS(f)
}
if (value.includes(d)) {
  //setChecked6('first')
  setIsSelectedDistanceS(true)
  setDistanceS(d)
}
if (value.includes(s)) {
 // setChecked7('first')
 setIsSelectedSecuriteS(true)
 setSecuriteS(s)
}

 let testAutreS=false
 for (let index = 0; index < value.length; index++) {
   if (value[index].includes(a)) {
     testAutreS=true
     setAutrePreciserS(value[index].split("/")[1]?.toUpperCase())
   }
   
 }
 if (testAutreS) {
  setIsSelectedAutresS(true)
  
 // setCheckedAutres('first')
}


      if (value2.includes(f)) {
        //setChecked5('first')
        setIsSelectedFinanciereE(true)
        setFinanciereE(f)
      }
      if (value2.includes(d)) {
        //setChecked6('first')
        setIsSelectedDistanceE(true)
        setDistanceE(d)
      }
      if (value2.includes(s)) {
       // setChecked7('first')
       setIsSelectedSecuriteE(true)
       setSecuriteS(s)
      }
      
       let testAutre=false
       for (let index = 0; index < value2.length; index++) {
         if (value2[index].includes(a)) {
           testAutre=true
           setAutrePreciserE(value2[index].split("/")[1]?.toUpperCase())
         }
         
       }
       if (testAutre) {
        setIsSelectedAutresE(true)
        
       // setCheckedAutres('first')
      }
     
      










     }
     realm.close()
  }
const dataRecours=[
  { key: '1#Centre de santé', value: 'Centre de santé' },
  { key: '2#Tradipraticien', value: 'Tradipraticien' },
  { key: '3#Auto-médication', value: 'Auto-médication' },
  { key: '4#Autres', value: 'Autres' }
  
]




/*useEffect(()=>{
console.log('ee')
},[checked,checked2])
*/


const loadMembers=async ()=>{
  //console.log('reload')

  let m=[]
  let section3_1Copy=[]
  let section3_2Copy=[]

   const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
  let section3_1= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  let section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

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
  console.log("Le x  : ",x.length)
  setPasEn(x.length)

  
 
  //console.log("Les membres deja dans la base : ",membres)
  realm.close()
}

  useEffect(()=>{
    //loadMembers()
    
    navigation.setOptions({headerRight: () => (
      <View style={{flexDirection:'row'}}>

      {auth?.edition=="Oui"? (<View style={{marginRight:10}}>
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
     <SectionIntro title="Accès aux services sociaux" subtitle="Éducation, santé, recours, mutuelle et assurance." icon="medicinebox" eyebrow="Section 7" />

   <View style={{flexDirection:'row',width:'90%',paddingTop:20}}>
    <Text style={( checked.length==0)?[styles.tText,{color:'red'}]:styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q1. </Text>
    Arrivez-vous à satisfaire les besoins en éducation des membres de votre ménage ? *</Text>


</View>
<View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:20,marginBottom:10}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setSatisfactionBesionEducation('1#Oui')
          setChecked('first')
          setChecked21('first')
          setIsSelectedAutresE(false)
          setIsSelectedDistanceE(false)
          setIsSelectedFinanciereE(false)
          setIsSelectedSecuriteE(false)
  
          setAutreE('')
          setAutrePreciserE('')
          setDistanceE('')
          setFinanciereE('')
          setSecuriteE('')
          setChecked80('second')
        
        }}
      />

      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked21 === 'second' ? 'checked' : 'unchecked' }
        onPress={() => {
          setSatisfactionBesionEducation('2#Non')
          setChecked('second')
          setChecked21('second')
          setChecked80('second')
        }}
      />

<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non concerné</Text>
      <RadioButton
        value="first"
        status={ checked80 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setSatisfactionBesionEducation('3#Non concerné')
          setChecked80('first')
          setChecked('second')
          setIsSelectedAutresE(false)
          setIsSelectedDistanceE(false)
          setIsSelectedFinanciereE(false)
          setIsSelectedSecuriteE(false)
          setChecked21('first')
          setAutreE('')
          setAutrePreciserE('')
          setDistanceE('')
          setFinanciereE('')
          setSecuriteE('')
        
        }}
      />

</View>


{(checked=='second' && checked80!=='first') ? (<View style={{width:'90%',paddingTop:11}} >
  

<View style={{paddingTop:1}}>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q2. </Text>
    Quelles sont les raisons ? *</Text>

<View style={{flexDirection:"row"}}>
<View style={{paddingTop:10,width:'100%',flexDirection:'row'}}>




  <View style={styles.checkboxContainer}>
       <CheckBox
         value={isSelectedFinanciereE}
         onValueChange={(value)=>{
           setIsSelectedFinanciereE(value)
           if(value==true){
             setFinanciereE("1#Financière")
           }
           else{
             setFinanciereE('')
           }
         //  console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Financières</Text>
     </View>
     <View style={styles.checkboxContainer}>
       <CheckBox
         value={isSelectedDistanceE}
         onValueChange={(value)=>{
           setIsSelectedDistanceE(value)
           if(value==true){
             setDistanceE("2#Distance")
           }
           else{
             setDistanceE('')
           }
          // console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Distance</Text>
     </View>
     <View style={styles.checkboxContainer}>
       <CheckBox
         value={isSelectedSecuriteE}
         onValueChange={(value)=>{
           setIsSelectedSecuriteE(value)
           if(value==true){
             setSecuriteE("3#Sécurité")
           }
           else{
             setSecuriteE('')
           }
          // console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Sécurité</Text>
       {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

     </View>
   
 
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
     
</View>
  {/*  <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'white',width:'90%',marginTop:20,marginBottom:10}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20}}>Financière</Text>
      <RadioButton
        value="first"
        status={ checked5 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          if (checked5=="first") {
            setChecked5("second")
            setFinanciereE('')
            
          }
          else{
           
            setFinanciereE('1#Financière')
            setChecked5("first")
          }
        
        }}
      />

      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20}}>Distance</Text>
      <RadioButton
        value="second"
        
        status={ checked6 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {

          if (checked6=="first") {
            setChecked6("second")
            setDistanceE('')
            
          }
          else{
            setChecked6("first")
            setDistanceE('2#Distance')
          }
        
        }}
      />
      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20}}>Securité</Text>
      <RadioButton
        value="second"
        
        status={ checked7 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          if (checked7=="first") {
            setChecked7("second")
            setSecuriteE('')
            
          }
          else{
            setChecked7("first")
            setSecuriteE('3#Sécurité')
          }
        }}
      />
      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20}}>Autres</Text>
      <RadioButton
        value="second"
        
        status={ checked8 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {

          if (checked8=="first") {
            setChecked8("second")
            setAutreE('')
            
          }
          else{
            setChecked8("first")
            setAutreE('4#Autres')
          }
        
        }}
      />

</View>*/}

   {/* <MultipleSelectList 
       boxStyles={{borderColor:'white'}}
        setSelected={(val) => setRaisonEducation(val) } 
        data={EDUC} 
        save="key"
        label="Raisons"
        onSelect={() =>{
          console.log(raisonEducation)} } 
       placeholder="Raisons"
        />*/}

     {/*<SelectionMultiple2/>*/}
     <View style={styles.checkboxContainer}>
       <CheckBox
      
         value={isSelectedAutresE}
         onValueChange={(value)=>{
           setIsSelectedAutresE(value)
           if(value!=true){
             console.log("")
           }
           
          
           //console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Autres</Text>

     {isSelectedAutresE?( <View><TextInput 
         placeholder='Préciser' 
         value={autrePreciserE}
         placeholderTextColor={'black'}
         style={[styles.tInput,{width:200}]}
         onChangeText={(value)=>{
          resetTimer()
           setAutrePreciserE(value)
          setAutreE("4#Autres/"+value)
 }}
 
 /></View>):(null)} 
      
     </View>

</View>

     
     
    
 </View>
   
 ):null
      }

<View style={{flexDirection:'row',width:'90%',paddingTop:20}}>
    <Text  style={( checked2.length==0)?[styles.tText,{color:'red'}]:styles.tText} ><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q3. </Text>
    Arrivez-vous à satisfaire les besoins de santé des membres de votre ménage ? *</Text>


</View>
<View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:20,paddingRight:25}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked2 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setSatisfactionBesionSante('1#Oui')
          setChecked2('first')
        
          setIsSelectedAutresS(false)
          setIsSelectedDistanceS(false)
          setIsSelectedFinanciereS(false)
          setIsSelectedSecuriteS(false)
          setAutreS('')
          setAutrePreciserS('')
          setDistanceS('')
          setFinanciereS('')
          setSecuriteS('')}}
      />

      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked2 === 'second' ? 'checked' : 'unchecked' }
        onPress={() => {
          setSatisfactionBesionSante('2#Non')
          setChecked2('second')
         
        
        }}
      />

</View>   


{checked2=='second' ? (<View style={{width:'90%',paddingTop:11}} >
  

<View style={{paddingTop:5,marginBottom:5}}>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q4. </Text>
    Quelles sont les raisons ? *</Text>

<View style={{flexDirection:"row"}}>
<View style={{paddingTop:10,width:'100%',flexDirection:'row'}}>




  <View style={styles.checkboxContainer}>
       <CheckBox
         value={isSelectedFinanciereS}
         onValueChange={(value)=>{
           setIsSelectedFinanciereS(value)
           if(value==true){
             setFinanciereS("1#Financière")
           }
           else{
             setFinanciereS('')
           }
          // console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Financières</Text>
     </View>
     <View style={styles.checkboxContainer}>
       <CheckBox
         value={isSelectedDistanceS}
         onValueChange={(value)=>{
           setIsSelectedDistanceS(value)
           if(value==true){
             setDistanceS("2#Distance")
           }
           else{
             setDistanceS('')
           }
         //  console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Distance</Text>
     </View>
     <View style={styles.checkboxContainer}>
       <CheckBox
         value={isSelectedSecuriteS}
         onValueChange={(value)=>{
           setIsSelectedSecuriteS(value)
           if(value==true){
             setSecuriteS("3#Sécurité")
           }
           else{
             setSecuriteS('')
           }
          // console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Sécurité</Text>
     </View>
   
 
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
     
</View>
  {/*  <View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'white',width:'90%',marginTop:20,marginBottom:10}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20}}>Financière</Text>
      <RadioButton
        value="first"
        status={ checked5 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          if (checked5=="first") {
            setChecked5("second")
            setFinanciereE('')
            
          }
          else{
           
            setFinanciereE('1#Financière')
            setChecked5("first")
          }
        
        }}
      />

      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20}}>Distance</Text>
      <RadioButton
        value="second"
        
        status={ checked6 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {

          if (checked6=="first") {
            setChecked6("second")
            setDistanceE('')
            
          }
          else{
            setChecked6("first")
            setDistanceE('2#Distance')
          }
        
        }}
      />
      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20}}>Securité</Text>
      <RadioButton
        value="second"
        
        status={ checked7 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          if (checked7=="first") {
            setChecked7("second")
            setSecuriteE('')
            
          }
          else{
            setChecked7("first")
            setSecuriteE('3#Sécurité')
          }
        }}
      />
      <Text style={{fontFamily:fonts.Bold,fontSize:20,paddingLeft:20}}>Autres</Text>
      <RadioButton
        value="second"
        
        status={ checked8 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {

          if (checked8=="first") {
            setChecked8("second")
            setAutreE('')
            
          }
          else{
            setChecked8("first")
            setAutreE('4#Autres')
          }
        
        }}
      />

</View>*/}

   {/* <MultipleSelectList 
       boxStyles={{borderColor:'white'}}
        setSelected={(val) => setRaisonEducation(val) } 
        data={EDUC} 
        save="key"
        label="Raisons"
        onSelect={() =>{
          console.log(raisonEducation)} } 
       placeholder="Raisons"
        />*/}

     {/*<SelectionMultiple2/>*/}
     <View style={styles.checkboxContainer}>
       <CheckBox
      
         value={isSelectedAutresS}
         onValueChange={(value)=>{
           setIsSelectedAutresS(value)
           if(value!=true){
             console.log("")
           }
           
          
         //  console.log("Value : ",value)
         }}
         style={styles.checkbox}
       />
       <Text style={styles.label3}>Autres</Text>

     {isSelectedAutresS?( <View><TextInput 
         placeholder='Préciser' 
         value={autrePreciserS}
         placeholderTextColor={'black'}
         style={[styles.tInput,{width:200}]}
         onChangeText={(value)=>{
          resetTimer()
           setAutrePreciserS(value)
          setAutreS("4#Autres/"+value)
 }}
 
 /></View>):(null)} 
      
     </View>

</View>

     
     
    
 </View>
   
 ):(null)
      }





{/*<Text  style={[styles.tText,{marginTop:20}]} >
En premier recours, où amenez-vous vos enfants de 0 – 5 ans pour des soins en cas de maladies ? * </Text>

<SelectList
save={'key'}
  maxHeight={200}
  
  setSelected={(value)=>{setPremierRecoursEnfant(value)}}
       boxStyles={styles.select}
        defaultOption={defaultRecours}
           placeholder={"En premier recours, où amenez-vous vos enfants de 0 – 5 ans pour des soins en cas de maladies ? "}
            data={dataRecours}
      />
*/}




<View><View style={{flexDirection:'row',width:'90%',paddingTop:20}}>
    <Text style={( (premierRecoursMembre.length==0))?[styles.tText,{color:'red'}]:styles.tText} ><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q5a. </Text>
    En premier recours, où amenez-vous les autres membres de votre ménage pour des soins en cas de maladies ? *</Text>


</View>
<View style={{flexDirection:'row',width:'90%',marginTop:20,marginBottom:20}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Centre de santé</Text>
      <RadioButton
        value="second"
        status={ centreMembre === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursMembre('1#Centre de santé')
          setCentreMembre('first')
          setTradiMembre('second')
          setAutoMembre('second')
          setAutreMembre('second')
        
          setAffAutreMembre(false)
        }}
      />

    







</View>

<View  style={{flexDirection:"row",alignItems:'flex-start',width:'90%',marginBottom:20}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Tradipraticien</Text>
      <RadioButton
        value="second"
        
        status={ tradiMembre === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursMembre('2#Tradipraticien')
          setCentreMembre('second')
          setTradiMembre('first')
          setAutoMembre('second')
          setAutreMembre('second')
        
          setAffAutreMembre(false)}}
      />

</View>
<View   style={{flexDirection:"row",alignItems:'flex-start',width:'90%'}} >

<Text style={{fontFamily:fonts.Bold,fontSize:20,marginBottom:20,color:'black'}}>Auto-médication</Text>
      <RadioButton
        value="second"
        
        status={ autoMembre === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursMembre('3#Auto-médication')
          setCentreMembre('second')
          setTradiMembre('second')
          setAutoMembre('first')
          setAutreMembre('second')  
       
          setAffAutreMembre(false)     
        }}
      />


</View>

{/*<View style={{width:'90%',flexDirection:'row'}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,marginBottom:20,color:'black'}}>Pas d'enfant de 0 à 5 ans</Text>
<RadioButton
        value="second"
        
        status={ pas === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursEnfant("5#Pas d'enfants de 0-5 ans")
          setCentre('second')
          setTradi('second')
          setAuto('second')
          setPas('first')
          setAutre('second')  
          setAffAutre(false)     
        }}
      />
      </View>*/}
<View style={{width:'90%',flexDirection:'row',borderBottomColor:'black',borderBottomWidth:2}}>

   


<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Autres</Text>
      <RadioButton
        value="second"
        
        status={ autreMembre === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setAffAutreMembre(true)
          setCentreMembre('second')
          setTradiMembre('second')
          setAutoMembre('second')
          setAutreMembre('first') 
         
        
        }}
      />


{affAutreMembre?(<View>

<TextInput 
  placeholder='Préciser' 
  value={premierRecoursMembreAutre}
  placeholderTextColor={'black'}
  style={[styles.tInput,{width:200}]}
  onChangeText={(value)=>{
    resetTimer()
    setPremierRecoursMembre("4#Autres/"+value)
    setPremierRecoursMembreAutre(value)
  }}
  
  /></View>
  
 ):(null)}

</View></View>


<View style={{flexDirection:'row',width:'90%',paddingTop:20}}>
    <Text style={( (premierRecoursEnfants.length==0))?[styles.tText,{color:'red'}]:styles.tText} ><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q5b. </Text>
    En premier recours, où amenez-vous les enfants de 0 – 5 ans et les femmes enceintes membres de votre ménage pour des soins en cas de maladies ? *</Text>


</View>
<View style={{flexDirection:'row',width:'90%',marginTop:20,marginBottom:20}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Centre de santé</Text>
      <RadioButton
        value="second"
        status={ centre === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursEnfant('1#Centre de santé')
          setCentre('first')
          setTradi('second')
          setAuto('second')
          setAutre('second')
          setPas('second')
          setAffAutre(false)
        }}
      />

    







</View>

<View  style={{flexDirection:"row",alignItems:'flex-start',width:'90%',marginBottom:20}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Tradipraticien</Text>
      <RadioButton
        value="second"
        
        status={ tradi === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursEnfant('2#Tradipraticien')
          setCentre('second')
          setTradi('first')
          setAuto('second')
          setAutre('second')
          setPas('second')
          setAffAutre(false)}}
      />

</View>
<View   style={{flexDirection:"row",alignItems:'flex-start',width:'90%'}} >

<Text style={{fontFamily:fonts.Bold,fontSize:20,marginBottom:20,color:'black'}}>Auto-médication</Text>
      <RadioButton
        value="second"
        
        status={ auto === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursEnfant('3#Auto-médication')
          setCentre('second')
          setTradi('second')
          setAuto('first')
          setAutre('second')  
          setPas('second')
          setAffAutre(false)     
        }}
      />


</View>

{/*<View style={{width:'90%',flexDirection:'row'}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,marginBottom:20,color:'black'}}>Pas d'enfant de 0 à 5 ans</Text>
<RadioButton
        value="second"
        
        status={ pas === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPremierRecoursEnfant("5#Pas d'enfants de 0-5 ans")
          setCentre('second')
          setTradi('second')
          setAuto('second')
          setPas('first')
          setAutre('second')  
          setAffAutre(false)     
        }}
      />
      </View>*/}
<View style={{width:'90%',flexDirection:'row',borderBottomColor:'black',borderBottomWidth:2}}>

   


<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Autres</Text>
      <RadioButton
        value="second"
        
        status={ autre === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setAffAutre(true)
          setCentre('second')
          setTradi('second')
          setAuto('second')
          setAutre('first') 
          setPas('second')
        
        }}
      />


{affAutre?(<View>

<TextInput 
  placeholder='Préciser' 
  value={premierRecoursEnfantsAutre}
  placeholderTextColor={'black'}
  style={[styles.tInput,{width:200}]}
  onChangeText={(value)=>{
    resetTimer()
    setPremierRecoursEnfant("4#Autres/"+value)
    setPremierRecoursEnfantAutre(value)
  }}
  
  /></View>
  
 ):(null)}

</View>










<View style={{flexDirection:'row',width:'90%',paddingTop:20}}>


    <Text style={( checked3.length==0)?[styles.tText,{color:'red'}]:styles.tText} ><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q6. </Text>
    Votre ménage est-il affilié à une mutuelle de santé ? * </Text>


</View>
<View style={{flexDirection:'row',borderBottomColor:'black',borderBottomWidth:1,width:'90%',marginTop:20,paddingRight:25}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked3 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setMutuelleSante('1#Oui')
          setAffMutuelle(true)
          setChecked3('first')}}
      />

      <Text style={{paddingLeft:20,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked3 === 'second' ? 'checked' : 'unchecked' }
        onPress={() => {
          setMutuelleSante('2#Non')
          setAffMutuelle(false)
          setNomMutuelleSante("")

          setChecked3('second')}}
      />

{affMutuelle?( <View><TextInput 
         placeholder='Préciser' 
         value={nomMutuelleSante}
         placeholderTextColor={'black'}
         style={[styles.tInput,{width:200}]}
         onChangeText={(value)=>{
          resetTimer()
           setNomMutuelleSante(value)
          
 }}
 
 /></View>):(null)} 

</View>

<View style={{flexDirection:'row',width:'90%',paddingTop:20}}>
    <Text style={( checked4.length==0)?[styles.tText,{color:'red'}]:styles.tText} ><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S7Q7. </Text>
    Bénéficiez-vous de la couverture assurance maladie universelle ? *</Text>


</View>
<View style={{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'black',width:'90%',marginTop:20,paddingRight:25}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked4 === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setAssuranceMaladie('1#Oui')
          setChecked4('first')}}
      />

      <Text style={{paddingLeft:20,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked4 === 'second' ? 'checked' : 'unchecked' }
        onPress={() => {
          setAssuranceMaladie('2#Non')
          setChecked4('second')}}
      />

</View>



<View style={{flexDirection:'row',paddingTop:20,width:'90%',alignItems:'center',justifyContent:'center'}}>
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
  let rsante=""
  let reduc=""

  if(financiereE.length>0){
    raisonEducation.push(financiereE)
  }
  if(distanceE.length>0){
    raisonEducation.push(distanceE)
  }
  if(securitaireE.length>0){
    raisonEducation.push(securitaireE)
  }
  if(autreE.length>0){
    raisonEducation.push(autreE)
  }


  if(financiereS.length>0){
    raisonSante.push(financiereS)
  }
  if(securitaireS.length>0){
    raisonSante.push(securitaireS)
  }
  if(distanceS.length>0){
    raisonSante.push(distanceS)
  }
  if(autreS.length>0){
    raisonSante.push(autreS)
  }
  


  let exist:any=[]
   const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section7").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   if(raisonSante.length==1){
    rsante=raisonSante[0]
   }
   else if(raisonSante.length>1){
    rsante=raisonSante[0]
    for (let index = 1; index < raisonSante.length; index++) {
      rsante=rsante+"-"+raisonSante[index]
      
    }
   }
   
  

   if(raisonEducation.length==1){
    reduc=raisonEducation[0]
   }
   else if(raisonEducation.length>1){
    reduc=raisonEducation[0]
    for (let index = 1; index < raisonEducation.length; index++) {
      reduc=reduc+"-"+raisonEducation[index]
      
    }
   }
   

   
  if(exist.length>0){
    
    
   // console.log("section7 superficie besoin educ ",exist[0].satisfactionBesionEducation)
  
    realm.write(() => {

     exist[0].satisfactionBesionEducation=satisfactionBesionEducation,
     exist[0].satisfactionBesionSante=satisfactionBesionSante,
     exist[0].premierRecoursEnfants=premierRecoursEnfants,
     exist[0].premierRecoursMembre=premierRecoursMembre,
     exist[0].assuranceMaladie=assuranceMaladie,
     exist[0].mutuelleSante=mutuelleSante,
     exist[0].raisonsEduction=reduc,
     exist[0].raisonsSante=rsante,
     exist[0].nomMutuelleSante=nomMutuelleSante

    
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section7', {
       numeroMenage:auth?.menageCourant.code,
       satisfactionBesionEducation:satisfactionBesionEducation,
       satisfactionBesionSante:satisfactionBesionSante,
       premierRecoursEnfants:premierRecoursEnfants,
       assuranceMaladie:assuranceMaladie,
       mutuelleSante:mutuelleSante,
       raisonsEduction:reduc,
       raisonsSante:rsante,
       premierRecoursMembre:premierRecoursMembre,
       nomMutuelleSante:nomMutuelleSante
     
       
      })
      ; 
    })
  

  }

  realm.close()
  setRaisonEducation([])
  setRaisonSante([])
  navigation.navigate('Possession de bien par le ménage (2/2)')}}>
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
    exist=realm.objects("section7").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    let rsante=""
    for (let index = 0; index < auth?.raisonSante.length; index++) {
      rsante=rsante+"-"+auth?.raisonSante[index]
      
    }
    let reduc=""
    for (let index = 0; index < auth?.raisonEducation.length; index++) {
      reduc=reduc+"-"+auth?.raisonEducation[index]
      
    }
   if(exist.length>0){
     
     
     console.log("section7 superficie besoin educ ",exist[0].satisfactionBesionEducation)
   
     realm.write(() => {

      exist[0].satisfactionBesionEducation=satisfactionBesionEducation,
      exist[0].satisfactionBesionSante=satisfactionBesionSante,
      exist[0].premierRecoursEnfants=premierRecoursEnfants,
      exist[0].assuranceMaladie=assuranceMaladie,
      exist[0].mutuelleSante=mutuelleSante,
      exist[0].raisonsEduction=reduc,
      exist[0].raisonsSante=rsante
 
     
  
      
     }
 
       
  
  )
 
   customAlert("Enregistrement reussi")
   }
   else{
     realm.write(()=>{
       realm.create('section7', {
        numeroMenage:auth?.menageCourant.code,
        satisfactionBesionEducation:satisfactionBesionEducation,
        satisfactionBesionSante:satisfactionBesionSante,
        premierRecoursEnfants:premierRecoursEnfants,
        assuranceMaladie:assuranceMaladie,
        mutuelleSante:mutuelleSante,
        raisonsEduction:reduc,
        raisonsSante:rsante
      
        
       })
       ; 
     })
     realm.close()
 
   }


}}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>*/}



<TouchableOpacity
style={{
  backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
marginRight:10,
height:50,
paddingTop:10,
marginBottom:10,
}}

onPress={async ()=>{ 

  let rsante=""
  let reduc=""

  if(financiereE.length>0){
    raisonEducation.push(financiereE)
  }
  if(distanceE.length>0){
    raisonEducation.push(distanceE)
  }
  if(securitaireE.length>0){
    raisonEducation.push(securitaireE)
  }
  if(autreE.length>0){
    raisonEducation.push(autreE)
  }


  if(financiereS.length>0){
    raisonSante.push(financiereS)
  }
  if(securitaireS.length>0){
    raisonSante.push(securitaireS)
  }
  if(distanceS.length>0){
    raisonSante.push(distanceS)
  }
  if(autreS.length>0){
    raisonSante.push(autreS)
  }
  


  let exist:any=[]
   const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section7").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   if(raisonSante.length==1){
    rsante=raisonSante[0]
   }
   else if(raisonSante.length>1){
    rsante=raisonSante[0]
    for (let index = 1; index < raisonSante.length; index++) {
      rsante=rsante+"-"+raisonSante[index]
      
    }
   }
   
  

   if(raisonEducation.length==1){
    reduc=raisonEducation[0]
   }
   else if(raisonEducation.length>1){
    reduc=raisonEducation[0]
    for (let index = 1; index < raisonEducation.length; index++) {
      reduc=reduc+"-"+raisonEducation[index]
      
    }
   }
   

   
  if(exist.length>0){
    
    
    //console.log("section7 superficie besoin educ ",exist[0].satisfactionBesionEducation)
  
    realm.write(() => {

     exist[0].satisfactionBesionEducation=satisfactionBesionEducation,
     exist[0].satisfactionBesionSante=satisfactionBesionSante,
     exist[0].premierRecoursEnfants=premierRecoursEnfants,
     exist[0].assuranceMaladie=assuranceMaladie,
     exist[0].mutuelleSante=mutuelleSante,
     exist[0].raisonsEduction=reduc,
     exist[0].raisonsSante=rsante,
     exist[0].nomMutuelleSante=nomMutuelleSante,
     exist[0].premierRecoursMembre=premierRecoursMembre


    
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section7', {
       numeroMenage:auth?.menageCourant.code,
       satisfactionBesionEducation:satisfactionBesionEducation,
       satisfactionBesionSante:satisfactionBesionSante,
       premierRecoursEnfants:premierRecoursEnfants,
       assuranceMaladie:assuranceMaladie,
       mutuelleSante:mutuelleSante,
       raisonsEduction:reduc,
       raisonsSante:rsante,
       nomMutuelleSante:nomMutuelleSante,
       premierRecoursMembre:premierRecoursMembre
     
       
      })
      ; 
    })
    realm.close()

  }


    auth?.section7Edit({
    satisfactionBesionEducation:satisfactionBesionEducation,
    satisfactionBesionSante:satisfactionBesionSante,
    premierRecoursEnfants:premierRecoursEnfants,
    assuranceMaladie:assuranceMaladie,
    mutuelleSante:mutuelleSante,
    raisonsEduction:auth?.raisonEducation,
    raisonsSante:auth?.raisonSante,
    coupon:auth?.menageCourant['coupon'],
    nomMutuelleSante:nomMutuelleSante
  })

  customAlert("Sauvegarde effectuée")
  setRaisonEducation([])
  setRaisonSante([])
//navigation.navigate("Date et heure de fin d'enrégistrement")

}}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>






<TouchableOpacity
style={(checked4.length==0||premierRecoursMembre.length==0||checked3.length==0|| premierRecoursEnfants.length==0|| (affMutuelle && nomMutuelleSante.length==0)||((checked=="second" && (financiereE=='' && distanceE=='' && securitaireE=='' && autreE=='' && checked80=='second'))||(checked2=="second" && (financiereS=='' && distanceS=='' && securitaireS=='' && autreS==''))))?{
backgroundColor:'#b22222',
borderWidth:1, 
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,

}:{
  backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:90,
height:50,
paddingTop:10,
marginBottom:10,
}}
disabled={checked4.length==0|| premierRecoursMembre.length==0|| checked3.length==0|| premierRecoursEnfants.length==0||(affMutuelle && nomMutuelleSante.length==0)||(checked=="second" && (financiereE=='' && distanceE=='' && securitaireE=='' && autreE=='' && checked80=='second'))||(checked2=="second" &&( financiereS=='' && distanceS=='' && securitaireS=='' && autreS==''))}

onPress={async ()=>{ 
setChargement(true)
  let rsante=""
  let reduc=""

  if(financiereE.length>0){
    raisonEducation.push(financiereE)
  }
  if(distanceE.length>0){
    raisonEducation.push(distanceE)
  }
  if(securitaireE.length>0){
    raisonEducation.push(securitaireE)
  }
  if(autreE.length>0){
    raisonEducation.push(autreE)
  }


  if(financiereS.length>0){
    raisonSante.push(financiereS)
  }
  if(securitaireS.length>0){
    raisonSante.push(securitaireS)
  }
  if(distanceS.length>0){
    raisonSante.push(distanceS)
  }
  if(autreS.length>0){
    raisonSante.push(autreS)
  }
  


  let exist:any=[]
   const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section7").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   if(raisonSante.length==1){
    rsante=raisonSante[0]
   }
   else if(raisonSante.length>1){
    rsante=raisonSante[0]
    for (let index = 1; index < raisonSante.length; index++) {
      rsante=rsante+"-"+raisonSante[index]
      
    }
   }
   
  

   if(raisonEducation.length==1){
    reduc=raisonEducation[0]
   }
   else if(raisonEducation.length>1){
    reduc=raisonEducation[0]
    for (let index = 1; index < raisonEducation.length; index++) {
      reduc=reduc+"-"+raisonEducation[index]
      
    }
   }
   

   
  if(exist.length>0){
    
    
   // console.log("section7 superficie besoin educ ",exist[0].satisfactionBesionEducation)
  
    realm.write(() => {

     exist[0].satisfactionBesionEducation=satisfactionBesionEducation,
     exist[0].satisfactionBesionSante=satisfactionBesionSante,
     exist[0].premierRecoursEnfants=premierRecoursEnfants,
     exist[0].assuranceMaladie=assuranceMaladie,
     exist[0].mutuelleSante=mutuelleSante,
     exist[0].raisonsEduction=reduc,
     exist[0].raisonsSante=rsante,
     exist[0].nomMutuelleSante=nomMutuelleSante,
     exist[0].premierRecoursMembre=premierRecoursMembre


    
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section7', {
       numeroMenage:auth?.menageCourant.code,
       satisfactionBesionEducation:satisfactionBesionEducation,
       satisfactionBesionSante:satisfactionBesionSante,
       premierRecoursEnfants:premierRecoursEnfants,
       assuranceMaladie:assuranceMaladie,
       mutuelleSante:mutuelleSante,
       raisonsEduction:reduc,
       raisonsSante:rsante,
       nomMutuelleSante:nomMutuelleSante,
       premierRecoursMembre:premierRecoursMembre
     
       
      })
      ; 
    })
  

  }

  realm.close()
    auth?.section7Edit({
    satisfactionBesionEducation:satisfactionBesionEducation,
    satisfactionBesionSante:satisfactionBesionSante,
    premierRecoursEnfants:premierRecoursEnfants,
    assuranceMaladie:assuranceMaladie,
    mutuelleSante:mutuelleSante,
    raisonsEduction:auth?.raisonEducation,
    raisonsSante:auth?.raisonSante,
    coupon:auth?.menageCourant['coupon']
  })
  setChargement(false)
  setRaisonEducation([])
  setRaisonSante([])
  
  
navigation.navigate("Généralités sur le ménage")}}>
<AntDesign style={{paddingLeft:30}} color="white" name="caretright" size={30} />

</TouchableOpacity>

</View>


{ /*<Input
placeholder='INPUT WITH ICON'
leftIcon={{ type: 'font-awesome', name: 'chevron-left' }}
/>

<Input
placeholder='INPUT WITH CUSTOM ICON'
leftIcon={
<Icon
name='user'
size={24}
color='black'
/>
}
/>


<Input
placeholder="Comment"
leftIcon={{ type: 'font-awesome', name: 'comment' }}

/>


<Input
placeholder='INPUT WITH ERROR MESSAGE'
errorStyle={{ color: 'red' }}
errorMessage='ENTER A VALID ERROR HERE'
/>

<Input placeholder="Password" secureTextEntry={true} />*/}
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
  }
});

//make this component available to the app
export default Section7;
