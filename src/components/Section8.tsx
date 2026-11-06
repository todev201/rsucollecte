//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert, Button, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Input } from 'react-native-elements';
import { fonts } from '../fonts';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
import SectionIntro from './ui/SectionIntro';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import { SelectList } from 'react-native-dropdown-select-list';
import Dialog from "react-native-dialog";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2, HOUSEHOLD_SOURCES } from '../utilities/utilities';
import { useInactivity } from '../../Session';
import {getHouseholdMemberAggregates, validateHouseholdMembers} from '../utilities/householdMembers';

// create a component
const dataOrdi=[
    { key: '1#Oui', value: 'Oui' },
    { key: '2#Non', value: 'Non' }
   
  ]
Icon.loadFont();
const Section8 = ({navigation}) => {
      const resetTimer = useInactivity();

    let section3_2:any=[]
    let section3_1:any=[]
    let section3_2Copy:any=[]
    let section3_1Copy:any=[]
    let membres:any=[]
    let membres2:any=[]
    let membres3:any=[]
  
    const auth = useAuth();
    const isLocalHousehold = auth?.menageCourant?.source === HOUSEHOLD_SOURCES.LOCAL;

    const getChefInfo=async ()=>{

      await AsyncStorage.setItem('nomChefPre',auth?.menageCourant['nomRepondant'])
      await AsyncStorage.setItem('prenomChefPre',auth?.menageCourant['prenomRepondant'])  
      await AsyncStorage.setItem('telephoneChefPre',auth?.menageCourant['telRepondant'])

         const nomChefPre1= await AsyncStorage.getItem('nomChefPre')
         const prenomChefPre1=  await AsyncStorage.getItem('prenomChefPre')  
         const telephoneChefPre1= await AsyncStorage.getItem('telephoneChefPre')
         const nomChefCollect1=  await AsyncStorage.getItem('nomChefCollecte')
         const prenomChefCollecte1= await AsyncStorage.getItem('prenomChefCollecte')
         const telephoneChefCollecte1=await AsyncStorage.getItem('telephoneChefCollecte')

         if(nomChefPre1 && prenomChefPre1 && telephoneChefPre1 && nomChefCollect1 && prenomChefCollecte1 && telephoneChefCollecte1){
          setNomChefPre(nomChefPre1)
         setPrenomChefPre(prenomChefPre1)
         setTelephoneChefPre(telephoneChefPre1)
         setNomChefCollecte(nomChefCollect1)
         setPrenomChefCollecte(prenomChefCollecte1)
         setTelephoneChefCollecte(telephoneChefCollecte1)

         }
         
    }


    const loadMembers2=async ()=>{
      //console.log('reload')

      const key:any=await getRealmKey2()
      let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
      section3_1= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
      section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   
      for (let index = 0; index < section3_1.length; index++) {
        section3_1Copy.push(JSON.parse(JSON.stringify(section3_1[index])))   
    }
    console.log("partie 1=====>",section3_1Copy[0])
    for (let index = 0; index < section3_2.length; index++) {
        section3_2Copy.push(JSON.parse(JSON.stringify(section3_2[index])))
        

    }

    console.log("partie 2=====>",section3_2Copy[6])

   for (let i = 0; i < section3_1Copy.length; i++) {
    for (let j = 0; j < section3_2Copy.length; j++) {
   
        if((section3_1Copy[i]['numeroMenage']==section3_2Copy[j]['numeroMenage']) &&(section3_1Copy[i]['numeroOrdre']==section3_2Copy[j]['numeroOrdre'])){
            //membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})
           membres.push({key:section3_2Copy[j].travail})
          }  
    }
    
   }
   //console.log("Les membres ===> ",membres)
      
      let x=membres.filter(function(el:any){
        return el.key=="1#Oui-salarié" || el.key=="1#Oui-non salarié"
      })
      setPersonneTravail(x.length.toString())
   
      
     
     // console.log("Les membres deja dans la base : ",membres)
      realm.close()
    }

  const loadMembers=async ()=>{
    const validation=await validateHouseholdMembers(String(auth?.menageCourant?.code ?? ''))
    if(!validation.valid){
      Alert.alert('Membres incomplets',validation.errors.join('\n'),[
        {text:'Retour aux membres',onPress:()=>navigation.replace('Liste des membres')},
      ])
      return
    }
    const aggregates=getHouseholdMemberAggregates(validation.members)
    const chefCollecte=validation.members.find(member=>member.numeroOrdre==='1')?.partie1
    if (chefCollecte) {
      setNomChefCollecte(String(chefCollecte.nom ?? ''))
      setPrenomChefCollecte(String(chefCollecte.prenom ?? ''))
      setTelephoneChefCollecte(String(chefCollecte.telephone ?? ''))
    }
    if (!isLocalHousehold) {
      setNomChefPre(String(auth?.menageCourant['nomRepondant'] ?? ''))
      setPrenomChefPre(String(auth?.menageCourant['prenomRepondant'] ?? ''))
      setTelephoneChefPre(String(auth?.menageCourant['telRepondant'] ?? ''))
    }
    setMoinsDe5(aggregates.under5.toString())
    setCinqAQuatorze(aggregates.age5To14.toString())
    setQuinzeADixSept(aggregates.age15To17.toString())
    setDixHuitEtPlus(aggregates.age18Plus.toString())
    setMineur(aggregates.age0To14.toString())
    setPersonneTravail(aggregates.working.toString())
    setTailleCollecte(aggregates.total.toString())
   if (!isLocalHousehold) {
    const t = (await AsyncStorage.getItem('TAILLE')) ?? ''
    setDifferenceTaille((aggregates.total-Number(t)).toString())
   } else {
    setDifferenceTaille('')
   }
  }
    const[confirm,setConfirm]=useState(false)

    const[personneTravail,setPersonneTravail]=useState('')
    const[mineur,setMineur]=useState('')
    const[moinsDe5,setMoinsDe5]=useState('')
    const[cinqAQuatorze,setCinqAQuatorze]=useState('')
    const[quinzeADixSept,setQuinzeADixSept]=useState('')
    const[dixHuitEtPlus,setDixHuitEtPlus]=useState('')
    const[taillePre,setTaillePre]=useState('')
    const[tailleCollecte,setTailleCollecte]=useState('')
    const[differenceTaille,setDifferenceTaille]=useState('')
    const[explicationTaille,setExplicationTaille]=useState('')
    const[nomChefPre,setNomChefPre]=useState('')
    const[prenomChefPre,setPrenomChefPre]=useState('')
    const[telephoneChefPre,setTelephoneChefPre]=useState('')
    const[nomChefCollecte,setNomChefCollecte]=useState('')
    const[prenomChefCollecte,setPrenomChefCollecte]=useState('')
    const[telephoneChefCollecte,setTelephoneChefCollecte]=useState('')
    const[explicationChef,setExplicationChef]=useState('')
    const[observation,setObservation]=useState('')
  
    const [chargement, setChargement] = useState(false);

    const [agence, setAgence] = useState('ISSP');

    const getAgence=async ()=>{
      let ag:any=  await AsyncStorage.getItem('agence')
      setAgence(ag)
    }
  
    const getData=async ()=>{
       const key:any=await getRealmKey2()
        let exist:any=[]
        let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
         exist=realm.objects("section8").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
         if (exist.length>0) {

          console.log("=============>",exist[0])
          
          // setMineur(exist[0].mineur)
          // setTailleCollecte(exist[0].tailleCollecte)
           setTaillePre(isLocalHousehold ? '' : exist[0].taillePre)
           setNomChefCollecte(exist[0].nomChefCollecte)
           setPrenomChefCollecte(exist[0].prenomChefCollecte)
           setNomChefPre(isLocalHousehold ? '' : exist[0].nomChefPre)
           setPrenomChefPre(isLocalHousehold ? '' : exist[0].prenomChefPre)
           setTelephoneChefCollecte(exist[0].telephoneChefCollecte)
           setTelephoneChefPre(isLocalHousehold ? '' : exist[0].telephoneChefPre)
           setExplicationChef(isLocalHousehold ? '' : exist[0].explicationChef)
           setExplicationTaille(isLocalHousehold ? '' : exist[0].explicationTaille)

           //setPersonneTravail(exist[0].personneTravail)
          // setDifferenceTaille(exist[0].differenceTaille)
           setObservation(exist[0].observation)
          

          

           

          

            // console.log("Section6_2======>",exist[0])
             
         }
       realm.close() 
    }
  const getTaille=async ()=>{
      if (isLocalHousehold) {
        setTaillePre('')
        return
      }
      const t = (await AsyncStorage.getItem('TAILLE')) ?? ''
      setTaillePre(t)
  }

    const historicalNextDisabled = !isLocalHousehold && (
      (Number(differenceTaille) > 0 && explicationTaille.length < 10) ||
      ((telephoneChefCollecte !== telephoneChefPre ||
        nomChefCollecte !== nomChefPre ||
        prenomChefCollecte !== prenomChefPre) && explicationChef.length < 10)
    )
    const historicalNextInvalidStyle = historicalNextDisabled ||
      (!isLocalHousehold && (
        (explicationTaille.length > 0 && explicationTaille.length < 10) ||
        (explicationChef.length > 0 && explicationChef.length < 10)
      ))

    useEffect(()=>{
    
      getAgence()
        loadMembers()
        getTaille()
       // getChefInfo()
        //loadMembers2()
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
  <SectionIntro title="Synthèse et observations" subtitle="Vérifiez les données calculées et complétez les observations finales." icon="solution1" eyebrow="Section 8" />

<View style={{width:'90%',paddingTop:11}} >
   
  
   

  <Text style={( personneTravail.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q1 </Text> Nombre de personnes dans le ménage qui travaillent *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={[styles.tInput, QUESTIONNAIRE_STYLES.calculatedInput]}
editable={false}
value={personneTravail}

onChangeText={(value)=>{
  resetTimer()
    setPersonneTravail(value)
 
}}
/>
   <Text style={( mineur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q2 </Text> Nombre d'enfants de zéro à 14 ans *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={[styles.tInput, QUESTIONNAIRE_STYLES.calculatedInput]}

value={mineur}
editable={false}
onChangeText={(value)=>{
  resetTimer()
    setMineur(value) 
}}
/>
   {[
     ['S8Q2_1', "Nombre d'enfants de moins de 5 ans", moinsDe5],
     ['S8Q2_2', "Nombre d'enfants de 5 à 14 ans", cinqAQuatorze],
     ['S8Q2_3', "Nombre de membres de 15 à 17 ans", quinzeADixSept],
     ['S8Q2_4', "Nombre de membres de 18 ans et plus", dixHuitEtPlus],
   ].map(([reference, label, value]) => (
     <View key={reference}>
       <Text style={styles.tText}>
         <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>{reference} </Text>
         {label}
       </Text>
       <TextInput keyboardType='numeric' style={[styles.tInput, QUESTIONNAIRE_STYLES.calculatedInput]} value={value} editable={false} />
     </View>
   ))}
   {!isLocalHousehold && <><Text style={( taillePre.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q3_1 </Text> Taille ménage préidentification *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={styles.tInput}
editable={false}
value={taillePre}

onChangeText={(value)=>{
  resetTimer()
  setTaillePre(value)
  
}}
/></>}


<View style={{paddingTop:5}}>
<Text style={( tailleCollecte.length==0)?[styles.tText,{color:'red'}]:styles.tText}>

   <Text style={styles.tText}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q3_2 </Text>
    Taille du ménage ou effectif total des membres du ménage à la collecte *</Text></Text>

    <TextInput 
       keyboardType='numeric'
        placeholder='' 

        placeholderTextColor={'black'}
        style={[styles.tInput, QUESTIONNAIRE_STYLES.calculatedInput]}

        value={tailleCollecte}
        editable={false}
        onChangeText={(value)=>{
          resetTimer()
        setTailleCollecte(value)
        
        }}
/>

</View>

   {!isLocalHousehold && <><Text style={( differenceTaille.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q3_3 </Text> La différence entre la taille à la collecte et la taille à la préidentification (collecte-preidentification) *</Text>
       <TextInput 
       keyboardType='numeric'
        placeholder='' 
        value={differenceTaille}

        editable={false}

        onChangeText={(value)=>{
          resetTimer()
            setDifferenceTaille(value)
}}
placeholderTextColor={'black'}
style={styles.tInput}

/>
{Number(differenceTaille)!==0?(<View>

    <Text style={( explicationTaille.length==0 ||(explicationTaille.length>0 && explicationTaille.length<10))?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q3_4 </Text> Explication sur la différence entre les tailles (10 caractères minimum) *</Text>
       <TextInput 
       
        placeholder='' 

        placeholderTextColor={'black'}
        style={{height:90,borderWidth:2,width:'90%',borderRadius:10,color:'black'}}


        value={explicationTaille}

onChangeText={(value)=>{
  resetTimer()
  setExplicationTaille(value)
  
}}
/>
</View>):(null)}
   
 



     <Text style={( nomChefPre.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q4_1 </Text>Nom du chef de ménage préidentifié *</Text>
         <TextInput 
        
        placeholder='' 
        value={nomChefPre}
        editable={false}

  onChangeText={(value)=>{
   setNomChefPre(value)



    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
<Text style={( prenomChefPre.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q4_2 </Text>Prénom du chef ménage préidentifié *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  value={prenomChefPre}
  editable={false}

  onChangeText={(value)=>{
    setPrenomChefPre(value)


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( telephoneChefPre.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q4_3 </Text>Téléphone du chef de ménage préidentifié *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={telephoneChefPre}
  editable={false}

  onChangeText={(value)=>{
    setTelephoneChefPre(value)
    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /></>}



  <Text style={( nomChefCollecte.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q5_1 </Text>Nom du chef de ménage à la collecte *</Text>
         <TextInput 
        
        placeholder='' 
        value={nomChefCollecte}
        editable={false}

  onChangeText={(value)=>{
   setNomChefCollecte(value)



    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
<Text style={( prenomChefCollecte.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q5_2 </Text>Prénom du chef ménage à la collecte *</Text>
         <TextInput 
        
  placeholder='' 
  
  value={prenomChefCollecte}
  editable={false}

  onChangeText={(value)=>{
    setPrenomChefCollecte(value)

  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( telephoneChefCollecte.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q5_3 </Text>Téléphone du chef de ménage à la collecte *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={telephoneChefCollecte}
  editable={false}

  onChangeText={(value)=>{
    setTelephoneChefCollecte(value)
    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />




  {
  !isLocalHousehold && (telephoneChefCollecte!==telephoneChefPre || nomChefCollecte!==nomChefPre ||prenomChefCollecte!==prenomChefPre)?(<View>

<Text style={( explicationChef.length==0 || (explicationChef.length>0 && explicationChef.length<10))?[styles.tText,{color:'red'}]:styles.tText}>
<Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q6 </Text> Explication sur la différence entre S8Q4 et S8Q5 (10 caractères minimum) *</Text>
   <TextInput 
   
    placeholder='' 

    placeholderTextColor={'black'}
    style={{height:90,borderWidth:2,width:'90%',borderRadius:10,color:'black'}}


    value={explicationChef}

onChangeText={(value)=>{
  resetTimer()
setExplicationChef(value)

}}
/>
</View>):(null)}



<Text style={( observation.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
<Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q7 </Text>Observation d'ordre général sur la collecte </Text>
   <TextInput 
   
    placeholder='' 

    placeholderTextColor={'black'}
    style={{height:90,borderWidth:2,width:'90%',borderRadius:10,color:'black'}}


    value={observation}

onChangeText={(value)=>{
  resetTimer()
setObservation(value)

}}
/>




<View style={{flexDirection:'row',width:'90%',alignItems:'center',justifyContent:'center',paddingRight:40,marginTop:20}}>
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
  let exist:any=[]
   const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section8").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("section6_2 superficie velo possedee",exist[0].velo)
  
    realm.write(() => {

          exist[0].personneTravail=personneTravail
          exist[0].mineur=mineur
          exist[0].moinsDe5=moinsDe5
          exist[0].cinqAQuatorze=cinqAQuatorze
          exist[0].quinzeADixSept=quinzeADixSept
          exist[0].dixHuitEtPlus=dixHuitEtPlus
          exist[0].taillePre=taillePre
          exist[0].tailleCollecte=tailleCollecte
          exist[0].differenceTaille=differenceTaille
          exist[0].explicationTaille=explicationTaille.toUpperCase()
          exist[0].nomChefPre=nomChefPre
          exist[0].prenomChefPre=prenomChefPre
          exist[0].telephoneChefPre=telephoneChefPre
          exist[0].nomChefCollecte=nomChefCollecte
          exist[0].prenomChefCollecte=prenomChefCollecte
          exist[0].telephoneChefCollecte=telephoneChefCollecte
          exist[0].explicationChef=explicationChef.toUpperCase()
          exist[0].observation=observation.toUpperCase()
      
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section8', {
       numeroMenage:auth?.menageCourant.code,
       personneTravail:personneTravail,
       mineur:mineur,
       moinsDe5:moinsDe5,
       cinqAQuatorze:cinqAQuatorze,
       quinzeADixSept:quinzeADixSept,
       dixHuitEtPlus:dixHuitEtPlus,
       taillePre:taillePre,
       tailleCollecte:tailleCollecte,
       differenceTaille:differenceTaille,
       explicationTaille:explicationTaille.toUpperCase(),
       nomChefPre:nomChefPre,
       prenomChefPre:prenomChefPre,
       telephoneChefPre:telephoneChefPre,
       nomChefCollecte:nomChefCollecte,
       prenomChefCollecte:prenomChefCollecte,
       telephoneChefCollecte:telephoneChefCollecte,
       explicationChef:explicationChef.toUpperCase(),
       observation:observation.toUpperCase()
     
       
      })
      ; 
    })
   

  }
  realm.close()
  navigation.navigate("Accès aux services sociaux de base")}}>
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
    exist=realm.objects("section6_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  
   if(exist.length>0){
     
     
     console.log("section6_2 superficie velo possedee",exist[0].velo)
   
     realm.write(() => {

        exist[0].auto=auto,
        exist[0].moto=moto,
        exist[0].velo=velo,
        exist[0].television=television,
        exist[0].posteRadio=posteRadio,
        exist[0].climatiseur=climatiseur,
        exist[0].telephoneMobil=telephoneMobil,
        exist[0].cuisiniere=cuisiniere,
        exist[0].foyerAmeliore=foyerAmeliore,
        exist[0].matelas=matelas,
        exist[0].decodeur=decodeur,
        exist[0].plaqueSolaire=plaqueSolaire
 
     
  
      
     }
 
       
  
  )
 
   customAlert("Enregistrement reussi")
   }
   else{
     realm.write(()=>{
       realm.create('section6_2', {
        numeroMenage:auth?.menageCourant.code,
        auto:auto,
        moto:moto,
        velo:velo,
        television:television,
        posteRadio:posteRadio,
        climatiseur:climatiseur,
        telephoneMobil:telephoneMobil,
        cuisiniere:cuisiniere,
        foyerAmeliore:foyerAmeliore,
        matelas:matelas,
        decodeur:decodeur,
        plaqueSolaire:plaqueSolaire
      
        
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
height:50,
marginRight:10,
paddingTop:10,
marginBottom:10,
}}

onPress={async ()=>{

    let exist:any=[]
     const key:any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
     exist=realm.objects("section8").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     if(exist.length>0){
    
    
      // console.log("section6_2 superficie velo possedee",exist[0].velo)
     
       realm.write(() => {
   
             exist[0].personneTravail=personneTravail
             exist[0].mineur=mineur
             exist[0].moinsDe5=moinsDe5
             exist[0].cinqAQuatorze=cinqAQuatorze
             exist[0].quinzeADixSept=quinzeADixSept
             exist[0].dixHuitEtPlus=dixHuitEtPlus
             exist[0].taillePre=taillePre
             exist[0].tailleCollecte=tailleCollecte
             exist[0].differenceTaille=differenceTaille
             exist[0].explicationTaille=explicationTaille.toUpperCase()
             exist[0].nomChefPre=nomChefPre
             exist[0].prenomChefPre=prenomChefPre
             exist[0].telephoneChefPre=telephoneChefPre
             exist[0].nomChefCollecte=nomChefCollecte
             exist[0].prenomChefCollecte=prenomChefCollecte
             exist[0].telephoneChefCollecte=telephoneChefCollecte
             exist[0].explicationChef=explicationChef.toUpperCase()
             exist[0].observation=observation.toUpperCase()
         
       }
   
         
    
    )
   
     //customAlert("Enregistrement reussi")
     }
     else{
       realm.write(()=>{
         realm.create('section8', {
          numeroMenage:auth?.menageCourant.code,
          personneTravail:personneTravail,
          mineur:mineur,
          moinsDe5:moinsDe5,
          cinqAQuatorze:cinqAQuatorze,
          quinzeADixSept:quinzeADixSept,
          dixHuitEtPlus:dixHuitEtPlus,
          taillePre:taillePre,
          tailleCollecte:tailleCollecte,
          differenceTaille:differenceTaille,
          explicationTaille:explicationTaille.toUpperCase(),
          nomChefPre:nomChefPre,
          prenomChefPre:prenomChefPre,
          telephoneChefPre:telephoneChefPre,
          nomChefCollecte:nomChefCollecte,
          prenomChefCollecte:prenomChefCollecte,
          telephoneChefCollecte:telephoneChefCollecte,
          explicationChef:explicationChef.toUpperCase(),
          observation:observation.toUpperCase()
        
          
         })
         ; 
       })
      
   
     }
     realm.close()
    customAlert("Sauvegarde effectuée")
    //navigation.navigate('Accès aux services sociaux de base')
    }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>




<TouchableOpacity
style={
  historicalNextInvalidStyle?{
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
disabled={historicalNextDisabled}

onPress={async ()=>{
setChargement(true)
    let exist:any=[]
     const key:any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
     exist=realm.objects("section8").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   
     if(exist.length>0){
    
    
      // console.log("section6_2 superficie velo possedee",exist[0].velo)
     
       realm.write(() => {
   
             exist[0].personneTravail=personneTravail
             exist[0].mineur=mineur
             exist[0].moinsDe5=moinsDe5
             exist[0].cinqAQuatorze=cinqAQuatorze
             exist[0].quinzeADixSept=quinzeADixSept
             exist[0].dixHuitEtPlus=dixHuitEtPlus
             exist[0].taillePre=taillePre
             exist[0].tailleCollecte=tailleCollecte
             exist[0].differenceTaille=differenceTaille
             exist[0].explicationTaille=explicationTaille
             exist[0].nomChefPre=nomChefPre
             exist[0].prenomChefPre=prenomChefPre
             exist[0].telephoneChefPre=telephoneChefPre
             exist[0].nomChefCollecte=nomChefCollecte
             exist[0].prenomChefCollecte=prenomChefCollecte
             exist[0].telephoneChefCollecte=telephoneChefCollecte
             exist[0].explicationChef=explicationChef
             exist[0].observation=observation
         
       }
   
         
    
    )
   
     //customAlert("Enregistrement reussi")
     }
     else{
       realm.write(()=>{
         realm.create('section8', {
          numeroMenage:auth?.menageCourant.code,
          personneTravail:personneTravail,
          mineur:mineur,
          moinsDe5:moinsDe5,
          cinqAQuatorze:cinqAQuatorze,
          quinzeADixSept:quinzeADixSept,
          dixHuitEtPlus:dixHuitEtPlus,
          taillePre:taillePre,
          tailleCollecte:tailleCollecte,
          differenceTaille:differenceTaille,
          explicationTaille:explicationTaille,
          nomChefPre:nomChefPre,
          prenomChefPre:prenomChefPre,
          telephoneChefPre:telephoneChefPre,
          nomChefCollecte:nomChefCollecte,
          prenomChefCollecte:prenomChefCollecte,
          telephoneChefCollecte:telephoneChefCollecte,
          explicationChef:explicationChef,
          observation:observation
        
          
         })
         ; 
       })
      
   
     }
    realm.close()
    setChargement(false)
    

    
    navigation.navigate("Date et heure de fin d'enrégistrement")}}>
<AntDesign style={{paddingLeft:30}} color="white" name="caretright" size={30} />

</TouchableOpacity>

</View></View>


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
export default Section8;
