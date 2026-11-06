//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, TouchableOpacity, Alert } from 'react-native';
import DatePicker from 'react-native-date-picker'
import { fonts } from '../fonts';
import SectionIntro from './ui/SectionIntro';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
// create a component

import useAuth from '../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { getRealmKey2 } from '../utilities/utilities';
import {validateHouseholdMembers} from '../utilities/householdMembers';
import {computeCollectionDuration} from '../utilities/householdCalculations';

const DateHeure2 = ({navigation}) => {
  const auth=useAuth()
    const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const [heure, setHeure] = useState('')
  const [dateString, setDateString] = useState('')

 const guardMembers=async ()=>{
  const validation=await validateHouseholdMembers(String(auth?.menageCourant?.code ?? ''))
  if(!validation.valid){
    Alert.alert('Collecte impossible',validation.errors.join('\n'),[
      {text:'Retour aux membres',onPress:()=>navigation.replace('Liste des membres')},
    ])
    return false
  }
  return true
 }

 const getPhoneDateTime=()=>{
  const now=new Date()
  return {
    date:`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`,
    heure:`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`,
  }
 }

 const getData=async ()=>{
  const key:any=await getRealmKey2()
   let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
  let exist:any=realm.objects("date_fin").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  if(exist.length>0 && auth?.edition=="Oui"){
    setDateString(exist[0].date)
    setHeure(exist[0].heure)
    const starts:any=realm.objects('date_debut').filtered('numeroMenage == $0',auth?.menageCourant.code)
    const duration=starts.length>0
      ? computeCollectionDuration(starts[0].date,starts[0].heure,exist[0].date,exist[0].heure)
      : ''
    realm.write(()=>{
      exist[0].duree=duration
    })
  }else {
    const phoneDateTime=getPhoneDateTime()
    setDateString(phoneDateTime.date)
    setHeure(phoneDateTime.heure)
    
  }
   console.log('')
  realm.close()

 }

  useEffect(()=>{
    guardMembers()
  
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
 
  },[date])
    return (
        <View style={styles.container}>
          <SectionIntro title="Fin de la collecte" subtitle="Vérifiez la date, l'heure et la durée avant d'ouvrir le récapitulatif." icon="checkcircleo" eyebrow="Clôture du questionnaire" />

        
           <Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q8. </Text> Date de fin d'enrégistrement</Text>
           


<TextInput 

 value={dateString}
onChangeText={(value)=>{setDateString(value)}}
placeholder='Date de fin enrégistrement' 
editable={false}
placeholderTextColor={'black'}

style={[styles.tInput]}

/>

           <Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q9. </Text> Heure de fin d'enrégistrement</Text>

  <TextInput 
  editable={false}
  value={heure}
  placeholder='Heure de fin enrégistrement' 
  onChangeText={(value)=>{
    setHeure(value)
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  />

<TouchableOpacity
style={{
backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:110,
height:50,
paddingTop:10,
marginBottom:10,

}}

onPress={async ()=>{
  if(!(await guardMembers())) return
  let exist:any=[]
  const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
  exist=realm.objects("date_fin").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

 if(exist.length>0){
   
   
   console.log("date fin existante ",exist[0].date)
 
  const phoneDateTime=getPhoneDateTime()
  const starts:any=realm.objects('date_debut').filtered('numeroMenage == $0',auth?.menageCourant.code)
  const duration=starts.length>0
    ? computeCollectionDuration(starts[0].date,starts[0].heure,phoneDateTime.date,phoneDateTime.heure)
    : ''
  setDateString(phoneDateTime.date)
  setHeure(phoneDateTime.heure)
  realm.write(() => {
   exist[0].heure=phoneDateTime.heure
   exist[0].date=phoneDateTime.date
   exist[0].duree=duration
    
   }
)

 }
 else{
   const phoneDateTime=getPhoneDateTime()
   const starts:any=realm.objects('date_debut').filtered('numeroMenage == $0',auth?.menageCourant.code)
   const duration=starts.length>0
    ? computeCollectionDuration(starts[0].date,starts[0].heure,phoneDateTime.date,phoneDateTime.heure)
    : ''
   realm.write(()=>{
     realm.create('date_fin', {
       numeroMenage:auth?.menageCourant.code,
      heure:phoneDateTime.heure,
      date:phoneDateTime.date,
      duree:duration,
     })
   })
}
  realm.close()
 
  navigation.navigate('Recapitulatif des données saisies')}}>
<Text style={{textAlign:'center',color:'white',fontSize:20}}>
Suivant 
</Text>
</TouchableOpacity>
        </View>
    );
};

// define your styles
const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
     
      padding:30,
      backgroundColor: '#f8f8ff',
      height:'100%',
      borderRadius:10,
      ...QUESTIONNAIRE_STYLES.screen,
  },
  tInput:{ borderWidth:2,
    ...QUESTIONNAIRE_STYLES.input,
    borderColor:'#0000ff',
    width:'80%',
    marginTop:10,
    borderRadius:5,
    marginBottom:12,
  backgroundColor:'gray',color:'white',textAlign:'center'},
  tText:{color:'white',textAlign:'center',fontFamily:fonts.SemiBold},
});

//make this component available to the app
export default DateHeure2;
