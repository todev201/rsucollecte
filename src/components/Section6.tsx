//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert, Button, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Input } from 'react-native-elements';
import { fonts } from '../fonts';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import Dialog from "react-native-dialog";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';

// create a component

Icon.loadFont();
const Section6 = ({navigation}) => {
    const resetTimer = useInactivity();


   let section3_2:any=[]
   let section3_1:any=[]
   let section3_2Copy:any=[]
   let section3_1Copy:any=[]
   let membres:any=[]
 
 

  const loadMembers=async ()=>{
   //console.log('reload')
   const key:any=await getRealmKey2()
   let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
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
        membres.push({key:section3_2Copy[j].travail})
       }  
 }
 
}
//console.log("Les membres ===> ",membres)
   
   let x=membres.filter(function(el:any){
     return el.key=="1#Oui-salarié" || el.key=="1#Oui-non salarié"
   })
   setTravail(x.length.toString())

   
  
   //console.log("Les membres deja dans la base : ",membres)
   realm.close()
 }


   const auth=useAuth()
   const[tracteur,setTracteur]=useState('')
   const[pulverisateur,setPulverisateur]=useState('')
   const[multiculteur,setMulticulteur]=useState('')
   const[charette,setCharette]=useState('')
   const[charue,setCharue]=useState('')
   const[machineLaver,setMachineLaver]=useState('')
   const[travail,setTravail]=useState('')
   const[confirm,setConfirm]=useState(false)
   const[confirm2,setConfirm2]=useState(false)

   
   const[bienPro,setNbBienPro]=useState('')


   const [chargement, setChargement] = useState(false);


   const[houeAsineEtoile,setHoueAsineEtoile]=useState('')
   const[animauxTraie,setAnimauxTraie]=useState('')
   const[semoir,setSemoir]=useState('')
   const[groupeMotoPompe,setGroupeMotoPompe]=useState('')
   const[pompeManuelle,setPompeManuelle]=useState('')
   const[petitEquipementAgricole,setPetitEquimentAgricole]=useState('')
   const[panneauxSolaires,setPanneauxSolaires]=useState('')
   const[brouette,setBrouette]=useState('')
   const[poussePousse,setPoussePousse]=useState('')
   const[camionnette,setCamionnette]=useState('')
   const[tricyleUtilitaire,setTricycleUtilitaire]=useState('')
   const[refrigerateurCongelateur,setRefrigerateurCongelateur]=useState('')
   const[machineCoudre,setMachineCoudre]=useState('')

   const [agence, setAgence] = useState('ISSP');

    

   const getAgence=async ()=>{
     let ag:any=  await AsyncStorage.getItem('agence')
     setAgence(ag)
   }
   const getData=async ()=>{
     const key:any=await getRealmKey2()
           let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section6_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   if (exist.length>0) {

    if(agence=="ISSP"){

      setAnimauxTraie(exist[0].animauxTraie)
      setBrouette(exist[0].brouette)
      setMachineLaver(exist[0].machineALaver)

      
      setCamionnette(exist[0].camionnette)
      setCharette(exist[0].charette)
      setNbBienPro(exist[0].bienPro)
      setCharue(exist[0].charue)
      setGroupeMotoPompe(exist[0].groupeMotoPompe)
      setHoueAsineEtoile(exist[0].houeAsineEtoile)
      setMachineCoudre(exist[0].machineCoudre)
      setMulticulteur(exist[0].multiculteur)
      setPanneauxSolaires(exist[0].panneauxSolaires)
      setPetitEquimentAgricole(exist[0].petitEquipementAgricole)
      setPompeManuelle(exist[0].pompeManuelle)
      setPoussePousse(exist[0].poussePousse)
      setPulverisateur(exist[0].pulverisateur)
      setRefrigerateurCongelateur(exist[0].refrigerateurCongelateur)
      setSemoir(exist[0].semoir)
      setTracteur(exist[0].tracteur)
      setTricycleUtilitaire(exist[0].tricyleUtilitaire)

    }

    else{

      setAnimauxTraie(exist[0].animauxTraie)
      setBrouette(exist[0].brouette)  
      setCharette(exist[0].charette)
      setNbBienPro(exist[0].bienPro)
      setCharue(exist[0].charue)
      setGroupeMotoPompe(exist[0].groupeMotoPompe)
      setHoueAsineEtoile(exist[0].houeAsineEtoile)
      setMachineCoudre(exist[0].machineCoudre)
      setMulticulteur(exist[0].multiculteur)
      setPanneauxSolaires(exist[0].panneauxSolaires)
      setPetitEquimentAgricole(exist[0].petitEquipementAgricole)
      setPompeManuelle(exist[0].pompeManuelle)
      setPoussePousse(exist[0].poussePousse)
      setPulverisateur(exist[0].pulverisateur)
      setSemoir(exist[0].semoir)
      setTracteur(exist[0].tracteur)

    }
     // console.log("Section6_1=====>",exist[0])
     

   }
   

    realm.close()
   }

   useEffect(()=>{
   
      loadMembers()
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

<View style={{width:'90%',paddingTop:11}} >
    <Text style={{color:'black',textAlign:'center',fontFamily:fonts.Bold,fontSize:20}}> <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q. </Text>Biens productifs</Text>
  
   

    <Text style={( tracteur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_01. </Text>Nombre de tracteurs *</Text>
         <TextInput 
         keyboardType='numeric'
         value={tracteur}

         onChangeText={(value)=>{
          resetTimer()
          if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
            customAlert("Invalide","Ce nombre n'est pas valide")
            setTracteur("")   }
            else if(value.includes(".")){
              customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
              setTracteur("")
            }
            else{
              setTracteur(value)
              if(Number(value)>10){
                 setConfirm(true)
               }
            }
           
         }}
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( pulverisateur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_02. </Text>Nombre de pulvérisateurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={pulverisateur}

  onChangeText={(value)=>{
resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPulverisateur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPulverisateur("")
      }
      else{
        setPulverisateur(value)
        if(Number(value)>10){
         setConfirm(true)
       }
      }
    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( multiculteur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_03. </Text> Nombre de multiculteurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  value={multiculteur}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setMulticulteur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setMulticulteur("")
      }
      else{
        setMulticulteur(value)
        if(Number(value)>10){
         setConfirm(true)
       }
      }

    
  }}
  />
     <Text style={( charette.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_04. </Text>Nombre de charettes *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={charette}

  onChangeText={(value)=>{

resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setCharette("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setCharette("")
      }
      else{
        setCharette(value)
        if(Number(value)>10){
         setConfirm(true)
       }
      }
    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( charue.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_05. </Text>Nombre de charues *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={charue}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setCharue("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setCharue("")
      }
      else{
        setCharue(value)
        if(Number(value)>10){
         setConfirm(true)
       }
      }

    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
 


     <Text style={( houeAsineEtoile.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_06. </Text>Nombre de houe asines/étoiles *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}

  value={houeAsineEtoile}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setHoueAsineEtoile("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setHoueAsineEtoile("")
      }
      else{
        setHoueAsineEtoile(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }
   
  }}
  
  />
     <Text style={( animauxTraie.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_07. </Text>Nombre d'animaux de trait (Ane, bœuf, cheval, dromadaire) *</Text>
     <TextInput 
     keyboardType='numeric'
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}

  value={animauxTraie}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setAnimauxTraie("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setAnimauxTraie("")
      }
      else{
        setAnimauxTraie(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }


    
  }}
  
  />
     <Text style={( semoir.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_08. </Text>Nombre de semoirs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={semoir}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setSemoir("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setSemoir("")
      }
      else{
        setSemoir(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( groupeMotoPompe.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_09. </Text>Nombre de groupe moto pompe *</Text>
     <TextInput 
     keyboardType='numeric'
  placeholder='' 
  value={groupeMotoPompe}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setGroupeMotoPompe("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setGroupeMotoPompe("")
      }

      else{
        setGroupeMotoPompe(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( pompeManuelle.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_10. </Text> Nombre de pompe manuelle *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={pompeManuelle}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPompeManuelle("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPompeManuelle("")
      }
      else{
        setPompeManuelle(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( petitEquipementAgricole.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_11. </Text>Nombre de petits équipements agricoles (houe, daba, pioche, etc) *</Text>
     <TextInput 
     keyboardType='numeric'
  placeholder='' 
  value={petitEquipementAgricole}

  onChangeText={(value)=>{
    resetTimer()


    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPetitEquimentAgricole("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPetitEquimentAgricole("")
      }
      else{
        setPetitEquimentAgricole(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( panneauxSolaires.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_12. </Text> Nombre de panneaux solaires *</Text>
     <TextInput 
     keyboardType='numeric'
  placeholder='' 
  value={panneauxSolaires}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPanneauxSolaires("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPanneauxSolaires("")
      }
      else{
        setPanneauxSolaires(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text style={( brouette.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_13. </Text>Nombre de brouettes *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  value={brouette}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setBrouette("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setBrouette("")
      }
      else{
        setBrouette(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

   
  }}
  />
     <Text style={( poussePousse.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_14. </Text>Nombre de pousse-pousses *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={poussePousse}

  onChangeText={(value)=>{

    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPoussePousse("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPoussePousse("")
      }

      else{
        setPoussePousse(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
   { agence=="ISSP"? (<View><Text style={( camionnette.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_15. </Text>Nombre de camionnettes *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={camionnette}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setCamionnette("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setCamionnette("")
      }
      else{
        setCamionnette(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }



    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
      <Text style={( tricyleUtilitaire.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
      <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_16. </Text> Nombre de tricycles utilitaires *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={tricyleUtilitaire}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setTricycleUtilitaire("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setTricycleUtilitaire("")
      }
      else{
        setTricycleUtilitaire(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }

    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
    
    <Text style={( refrigerateurCongelateur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_17. </Text>Nombre de réfrigérateurs/congélateurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={refrigerateurCongelateur}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setRefrigerateurCongelateur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setRefrigerateurCongelateur("")
      }
      else{
        setRefrigerateurCongelateur(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
        <Text style={( machineLaver.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
       <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_18. </Text>Nombre de machine à laver(pour linge) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={machineLaver}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setMachineLaver("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setMachineLaver("")
      }
      else{
        setMachineLaver(value)
        if(Number(value)>10){
         setConfirm(true)
       }
      }



    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /></View>):(null)  
   
  
  }
    
    <Text style={( machineCoudre.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_19. </Text>Nombre de machine à coudre *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={machineCoudre}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setMachineCoudre("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setMachineCoudre("")
      }
      else{
        setMachineCoudre(value)
        if(Number(value)>100){
         setConfirm2(true)
       }
      }


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
          <Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q1_20. </Text>Nombre de biens productifs possédés par votre ménage *</Text>

   <TextInput 
    value={(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString()}
    editable={false}
    onChangeText={()=>{
      setNbBienPro((Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString())
    }}
  placeholder='Nombre d’animaux possédés par votre ménage' 
  
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'grey'}]}
  
  />
    
    {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

    <Dialog.Container visible={confirm} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr de ce nombre ? 
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm(false)
        customAlert("Veuillez corriger")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setConfirm(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>


      
    <Dialog.Container visible={confirm2} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Êtes-vous sûr de ce nombre ? 
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm2(false)
        customAlert("Veuillez corriger")
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
        setConfirm2(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>  
     
    
 </View>

<View style={{flexDirection:'row',width:'90%',alignItems:'center',justifyContent:'center',paddingRight:40}}>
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
    exist=realm.objects("section6_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  
   if(exist.length>0){
     
     
     //("section6_1 superficie tracteur possedee",exist[0].tracteur)
   
     realm.write(() => {
 
      exist[0].tracteur=tracteur,
      exist[0].pulverisateur=pulverisateur,
      exist[0].multiculteur=multiculteur,
      exist[0].charette=charette,
      exist[0].charue=charue,
      exist[0].bienPro=(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString(),
      exist[0].houeAsineEtoile=houeAsineEtoile,
      exist[0].animauxTraie=animauxTraie,
      exist[0].semoir=semoir,
      exist[0].groupeMotoPompe=groupeMotoPompe,
      exist[0].pompeManuelle=pompeManuelle,
      exist[0].petitEquipementAgricole=petitEquipementAgricole,
      exist[0].panneauxSolaires=panneauxSolaires,
      exist[0].brouette=brouette,
      exist[0].poussePousse=poussePousse,
      exist[0].camionnette=camionnette,
      exist[0].tricyleUtilitaire=tricyleUtilitaire,
      exist[0].refrigerateurCongelateur=refrigerateurCongelateur,
      exist[0].machineCoudre=machineCoudre,
      exist[0].machineALaver=machineLaver,
      exist[0].personnesQuiTravail=travail
  
      
     }
 
       
  
  )
 
   //customAlert("Enregistrement reussi")
   }
   else{
     realm.write(()=>{
       realm.create('section6_1', {
         numeroMenage:auth?.menageCourant.code,
         tracteur:tracteur,
         pulverisateur:pulverisateur,
         multiculteur:multiculteur,
         charette:charette,
         charue:charue,
         bienPro:(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString(),
         houeAsineEtoile:houeAsineEtoile,
         animauxTraie:animauxTraie,
         semoir:semoir,
         groupeMotoPompe:groupeMotoPompe,
         pompeManuelle:pompeManuelle,
         petitEquipementAgricole:petitEquipementAgricole,
         panneauxSolaires:panneauxSolaires,
         brouette:brouette,
         poussePousse:poussePousse,
         camionnette:camionnette,
         tricyleUtilitaire:tricyleUtilitaire,
         refrigerateurCongelateur:refrigerateurCongelateur,
         machineCoudre:machineCoudre,
         machineALaver:machineLaver,
         personnesQuiTravail:travail
      
        
       })
       ; 
     })
   
 
   }
   realm.close()
   if(agence=="ISSP"){
    navigation.navigate("Moyen d'existence (2/2)")

  }
  else{
    navigation.navigate("Moyen d'existence (1/2)")


  }
  }}>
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
    exist=realm.objects("section6_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  
   if(exist.length>0){
     
     
     console.log("section6_1 superficie tracteur possedee",exist[0].tracteur)
   
     realm.write(() => {
 
      exist[0].tracteur=tracteur,
      exist[0].pulverisateur=pulverisateur,
      exist[0].multiculteur=multiculteur,
      exist[0].charette=charette,
      exist[0].charue=charue,
      exist[0].houeAsineEtoile=houeAsineEtoile,
      exist[0].animauxTraie=animauxTraie,
      exist[0].semoir=semoir,
      exist[0].groupeMotoPompe=groupeMotoPompe,
      exist[0].pompeManuelle=pompeManuelle,
      exist[0].petitEquipementAgricole=petitEquipementAgricole,
      exist[0].panneauxSolaires=panneauxSolaires,
      exist[0].brouette=brouette,
      exist[0].poussePousse=poussePousse,
      exist[0].camionnette=camionnette,
      exist[0].tricyleUtilitaire=tricyleUtilitaire,
      exist[0].refrigerateurCongelateur=refrigerateurCongelateur,
      exist[0].machineCoudre=machineCoudre
  
      
     }
 
       
  
  )
 
   customAlert("Enregistrement reussi")
   }
   else{
     realm.write(()=>{
       realm.create('section6_1', {
         numeroMenage:auth?.menageCourant.code,
         tracteur:tracteur,
         pulverisateur:pulverisateur,
         multiculteur:multiculteur,
         charette:charette,
         charue:charue,
         houeAsineEtoile:houeAsineEtoile,
         animauxTraie:animauxTraie,
         semoir:semoir,
         groupeMotoPompe:groupeMotoPompe,
         pompeManuelle:pompeManuelle,
         petitEquipementAgricole:petitEquipementAgricole,
         panneauxSolaires:panneauxSolaires,
         brouette:brouette,
         poussePousse:poussePousse,
         camionnette:camionnette,
         tricyleUtilitaire:tricyleUtilitaire,
         refrigerateurCongelateur:refrigerateurCongelateur,
         machineCoudre:machineCoudre,
      
        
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

   let exist:any=[]
   const key:any=await getRealmKey2()
   let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
    exist=realm.objects("section6_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  
   if(exist.length>0){
     
     
    // console.log("section6_1 superficie tracteur possedee",exist[0].tracteur)
   
     realm.write(() => {
 
      exist[0].tracteur=tracteur,
      exist[0].pulverisateur=pulverisateur,
      exist[0].multiculteur=multiculteur,
      exist[0].charette=charette,
      exist[0].charue=charue,
      exist[0].bienPro=(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString(),
      exist[0].houeAsineEtoile=houeAsineEtoile,
      exist[0].animauxTraie=animauxTraie,
      exist[0].semoir=semoir,
      exist[0].groupeMotoPompe=groupeMotoPompe,
      exist[0].pompeManuelle=pompeManuelle,
      exist[0].petitEquipementAgricole=petitEquipementAgricole,
      exist[0].panneauxSolaires=panneauxSolaires,
      exist[0].brouette=brouette,
      exist[0].poussePousse=poussePousse,
      exist[0].camionnette=camionnette,
      exist[0].tricyleUtilitaire=tricyleUtilitaire,
      exist[0].refrigerateurCongelateur=refrigerateurCongelateur,
      exist[0].machineCoudre=machineCoudre,
      exist[0].machineALaver=machineLaver,
      exist[0].personnesQuiTravail=travail
  
      
     }
 
       
  
  )
 
   //customAlert("Enregistrement reussi")
   }
   else{
     realm.write(()=>{
       realm.create('section6_1', {
         numeroMenage:auth?.menageCourant.code,
         tracteur:tracteur,
         pulverisateur:pulverisateur,
         multiculteur:multiculteur,
         charette:charette,
         charue:charue,
         bienPro:(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString(),
         houeAsineEtoile:houeAsineEtoile,
         animauxTraie:animauxTraie,
         semoir:semoir,
         groupeMotoPompe:groupeMotoPompe,
         pompeManuelle:pompeManuelle,
         petitEquipementAgricole:petitEquipementAgricole,
         panneauxSolaires:panneauxSolaires,
         brouette:brouette,
         poussePousse:poussePousse,
         camionnette:camionnette,
         tricyleUtilitaire:tricyleUtilitaire,
         refrigerateurCongelateur:refrigerateurCongelateur,
         machineCoudre:machineCoudre,
         machineALaver:machineLaver,
         personnesQuiTravail:travail
      
        
       })
       ; 
     })
     realm.close()
 
   }
   customAlert("Sauvegarde effectuée")
  // navigation.navigate('Possession de bien par le ménage (2/2)')
   }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>



<TouchableOpacity
style={
  (tracteur.length==0||
    pulverisateur.length==0||
    multiculteur.length==0||
    charette.length==0||
    charue.length==0||
    houeAsineEtoile.length==0||
    animauxTraie.length==0||
    semoir.length==0||
    groupeMotoPompe.length==0||
    pompeManuelle.length==0||
    petitEquipementAgricole.length==0||
    panneauxSolaires.length==0||
    brouette.length==0||
    poussePousse.length==0||

    (agence=="ISSP" && (camionnette.length==0||
      tricyleUtilitaire.length==0||
      refrigerateurCongelateur.length==0||
      machineLaver.length==0))||   
      machineCoudre.length==0
    )?{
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
  (tracteur.length==0||
    pulverisateur.length==0||
    multiculteur.length==0||
    charette.length==0||
    charue.length==0||
    houeAsineEtoile.length==0||
    animauxTraie.length==0||
    semoir.length==0||
    groupeMotoPompe.length==0||
    pompeManuelle.length==0||
    petitEquipementAgricole.length==0||
    panneauxSolaires.length==0||
    brouette.length==0||
    poussePousse.length==0||

    (agence=="ISSP" && (camionnette.length==0||
      tricyleUtilitaire.length==0||
      refrigerateurCongelateur.length==0||
      machineLaver.length==0))||   
      machineCoudre.length==0
    )
  }

onPress={async ()=>{
setChargement(true)
   let exist:any=[]
   const key:any=await getRealmKey2()
   let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
    exist=realm.objects("section6_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  
   if(exist.length>0){
     
     
    // console.log("section6_1 superficie tracteur possedee",exist[0].tracteur)
   
     realm.write(() => {
 
      exist[0].tracteur=tracteur,
      exist[0].pulverisateur=pulverisateur,
      exist[0].multiculteur=multiculteur,
      exist[0].charette=charette,
      exist[0].charue=charue,
      exist[0].bienPro=(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString(),
      exist[0].houeAsineEtoile=houeAsineEtoile,
      exist[0].animauxTraie=animauxTraie,
      exist[0].semoir=semoir,
      exist[0].groupeMotoPompe=groupeMotoPompe,
      exist[0].pompeManuelle=pompeManuelle,
      exist[0].petitEquipementAgricole=petitEquipementAgricole,
      exist[0].panneauxSolaires=panneauxSolaires,
      exist[0].brouette=brouette,
      exist[0].poussePousse=poussePousse,
      exist[0].camionnette=camionnette,
      exist[0].tricyleUtilitaire=tricyleUtilitaire,
      exist[0].refrigerateurCongelateur=refrigerateurCongelateur,
      exist[0].machineCoudre=machineCoudre,
      exist[0].machineALaver=machineLaver,
      exist[0].personnesQuiTravail=travail
  
      
     }
 
       
  
  )
 
   //customAlert("Enregistrement reussi")
   }
   else{
     realm.write(()=>{
       realm.create('section6_1', {
         numeroMenage:auth?.menageCourant.code,
         tracteur:tracteur,
         pulverisateur:pulverisateur,
         multiculteur:multiculteur,
         charette:charette,
         charue:charue,
         bienPro:(Number(tracteur)+Number(pulverisateur)+Number(multiculteur)+Number(charette)+Number(charue)+Number(houeAsineEtoile)+Number(animauxTraie)+Number(semoir)+Number(groupeMotoPompe)+Number(pompeManuelle)+Number(petitEquipementAgricole)+Number(panneauxSolaires)+Number(brouette)+Number(poussePousse)+Number(camionnette)+Number(tricyleUtilitaire)+Number(refrigerateurCongelateur)+Number(machineLaver)+Number(machineCoudre)).toString(),
         houeAsineEtoile:houeAsineEtoile,
         animauxTraie:animauxTraie,
         semoir:semoir,
         groupeMotoPompe:groupeMotoPompe,
         pompeManuelle:pompeManuelle,
         petitEquipementAgricole:petitEquipementAgricole,
         panneauxSolaires:panneauxSolaires,
         brouette:brouette,
         poussePousse:poussePousse,
         camionnette:camionnette,
         tricyleUtilitaire:tricyleUtilitaire,
         refrigerateurCongelateur:refrigerateurCongelateur,
         machineCoudre:machineCoudre,
         machineALaver:machineLaver,
         personnesQuiTravail:travail
      
        
       })
       ; 
     })
   
 
   }
   realm.close()
   setChargement(false)
   navigation.navigate('Possession de bien par le ménage (2/2)')}}>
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
// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6FB',
  },
  selectT:{
    fontSize:15,
    fontFamily:fonts.Medium,
    color:'#0F172A',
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
  drop:{
    color:'#475569',
    fontSize:14,
    fontFamily:fonts.Regular,
    width:'90%',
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
});

//make this component available to the app
export default Section6;
