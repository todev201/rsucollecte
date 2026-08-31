//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, TouchableOpacity, Alert } from 'react-native';
import DatePicker from 'react-native-date-picker'
import { fonts } from '../fonts';
// create a component

import useAuth from '../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { getRealmKey2 } from '../utilities/utilities';

const DateHeure2 = ({navigation}) => {
  const auth=useAuth()
    const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const [heure, setHeure] = useState('')
  const [dateString, setDateString] = useState('')

 const getData=async ()=>{
  const key:any=await getRealmKey2()
   let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
  let  exist=realm.objects("date_fin").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  if(exist.length>0 && auth?.edition=="Oui"){
    setDateString(exist[0].date)
    setHeure(exist[0].heure)
  }else {
    setDateString(date.toISOString().split('T')[0])
    setHeure(date.toISOString().split('T')[1].split('.')[0].substring(0,5))
    
  }
   console.log('')
  realm.close()

 }

  useEffect(()=>{
  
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
    setHeure(heure)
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
  let exist:any=[]
  const key:any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
  exist=realm.objects("date_fin").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

 if(exist.length>0 && auth?.edition=="Non"){
   
   
   console.log("date fin existante ",exist[0].date)
 
   realm.write(() => {

     
    exist[0].heure=date.toISOString().split('T')[1].split('.')[0].substring(0,5),
    exist[0].date=dateString
    
   }
)

 }
 else if(exist.length>0 && auth?.edition=="Oui"){
   
   
  console.log("date fin existante ",exist[0].date)

  /*realm.write(() => {

    
   exist[0].heure=date.toISOString().split('T')[1].split('.')[0].substring(0,5),
   exist[0].date=dateString
   
  }
)*/

}
 else{
   realm.write(()=>{
     realm.create('date_fin', {
       numeroMenage:auth?.menageCourant.code,
       heure:heure,
       date:dateString
 
      
     })
     ; 
   })
   realm.close()

 }
 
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
      borderRadius:10
  },
  tInput:{ borderWidth:2,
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
