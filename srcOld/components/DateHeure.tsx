//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, ScrollView,StyleSheet, Button, TextInput, TouchableOpacity, Alert } from 'react-native';
import { fonts } from '../fonts';
// create a component
import { SelectList } from 'react-native-dropdown-select-list';

import useAuth from '../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';


const dataParente=[
   { key: '1#Chef de ménage', value: 'Chef de ménage' },
   { key: '2#Conjoint(e)', value: 'Conjoint(e)' },
   { key: '3#Fils/Fille', value: 'Fils/Fille' },
   { key: '4#Petit fils/Petite fille', value: 'Petit fils/Petite fille' },
   { key: '5#Père/mère', value: 'Père/mère' },
   { key: '6#Frère/soeur', value: 'Frère/soeur' },
   { key: '7#Autre parent', value: 'Autre parent' },
   { key: '8#Aide ménagère/personnel de maison', value: 'Domestique/personnel de maison' },
   { key: '9#Sans lien de parenté', value: 'Sans lien de parenté' }
   
 ]

const DateHeure = ({navigation}) => {
  const auth=useAuth()
    const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const [heure, setHeure] = useState('')
  const [dateString, setDateString] = useState('')

  const [nomPrenomRepondant, setNomPrenomRepondant] = useState('');
  const [lienRepondantAvecLeCm, setLienRepondantAvecLeCm] = useState('');

  const [defaultParente,setDefaultParente]=useState({key:'',value:''})

  const [nomToucher, setNomT] = useState(false);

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
  let realm = new Realm({path: 'rsucollecte.realm'})
  let  exist=realm.objects("date_debut").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  if(exist.length>0){
    setDateString(exist[0].date)
    setHeure(exist[0].heure)
    setNomPrenomRepondant(exist[0].nomPrenomRepondant)
    let lien=dataParente.filter(function(el){
      return el.key==exist[0].lienRepondantAvecLeCm
    })
    setDefaultParente(lien[0])
  }else{
    setDateString(date.toISOString().split('T')[0])
    setHeure(date.toISOString().split('T')[1].split('.')[0].substring(0,5))
    
  }
   console.log('')
  realm.close()

  },[date])
    return (

      <ScrollView>
  
        <View style={styles.container}>

        
           <Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black',width:'80%'}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S2Q8_1. </Text> Date de début d'enrégistrement</Text>
           


<TextInput 

 value={dateString}
onChangeText={(value)=>{setDateString(value)}}
placeholder='Date enrégistrement' 
editable={false}
placeholderTextColor={'black'}

style={[styles.tInput]}

/>

           <Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black',width:'80%'}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S2Q8_2. </Text> Heure de début d'enrégistrement</Text>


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

<Text style={( nomPrenomRepondant?.length==0)?[styles.tText2,{color:'red',fontFamily:fonts.Bold,fontSize:19,marginTop:20}]:styles.tText2}><Text style={{color:'black',fontFamily:fonts.Bold}}>S2Q9  </Text>Nom et prénom du repondant aux questions *</Text>
   {(nomToucher && nomPrenomRepondant?.length<4)?(<Text style={{color:'#dc143c'}}>Au moins 4 caractères</Text>):(null)}


<TextInput 
    placeholder='Nom prénom' 
   
    placeholderTextColor={'black'}
    style={[styles.tInput2]}
    value={nomPrenomRepondant}
   
    autoCapitalize="characters"
     keyboardType="ascii-capable"
    onFocus={()=>{setNomT(true)}}
    onChangeText={(value)=>{setNomPrenomRepondant(value.replace(/[0-9]/g, ''))}}
    
    />


<View style={{paddingTop:5,marginBottom:20,width:'80%'}}>
  <Text style={(lienRepondantAvecLeCm.length==0 )?[styles.tText2,{color:'red'}]:styles.tText2}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S3Q13. </Text>Quel est le lien de parenté de <Text style={{color:'black',fontFamily:fonts.Black}}>{nomPrenomRepondant}</Text> avec le chef de ménage ?*</Text>
  <SelectList
  save={'key'}
    maxHeight={340}
    inputStyles={styles.selectT}
boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'100%'}}
dropdownTextStyles={styles.drop}  
    setSelected={(value:any)=>{ 
      setLienRepondantAvecLeCm(value)
  
     }}
   




   
         defaultOption={defaultParente}
             placeholder={"Selectionner le lien"}
              data={dataParente}
        />
  
  </View>
<TouchableOpacity
style={(lienRepondantAvecLeCm.length==0 || nomPrenomRepondant.length==0)?{
backgroundColor:'#b22222',
borderWidth:1,
borderRadius:5,
width:110,
height:50,
paddingTop:10,
marginBottom:10,

}:{
  backgroundColor:'gray',
  borderWidth:1,
  borderRadius:5,
  width:110,
  height:50,
  paddingTop:10,
  marginBottom:10,
  
  }}

  disabled={(lienRepondantAvecLeCm.length==0 || nomPrenomRepondant.length==0)}

onPress={()=>{

  let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm'})
   exist=realm.objects("date_debut").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

 if(exist.length>0){
   
   
   console.log("date debut existante ",exist[0].date)
 
   realm.write(() => {

     
    exist[0].nomPrenomRepondant=nomPrenomRepondant,
    exist[0].lienRepondantAvecLeCm=lienRepondantAvecLeCm


   
    
   }
)

 //Alert.alert("Enregistrement reussi")
 }
 else{
   realm.write(()=>{
     realm.create('date_debut', {
       numeroMenage:auth?.menageCourant.code,
       heure:heure,
       date:dateString,
       nomPrenomRepondant:nomPrenomRepondant,
       lienRepondantAvecLeCm:lienRepondantAvecLeCm
 
       
      
     })
     ; 
   })
   realm.close()

 }
  auth?.temp1Edit({
    heure:date.toISOString().split('T')[1].split('.')[0].substring(0,5),
    date:date.toISOString().split('T')[0],
    couponMenage:auth?.menageCourant['coupon']
  })
  navigation.navigate('Identification du ménage')
  }}>
<Text style={{textAlign:'center',color:'white',fontSize:20}}>
Suivant 
</Text>
</TouchableOpacity>
        </View>
        </ScrollView>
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

    tText2:{color:'black',textAlign:'left',fontFamily:fonts.SemiBold,fontSize:20,width:'80%'},
    tInput2:{ borderWidth:2,
      width:'80%',
      marginTop:10,
      borderRadius:5,
      marginBottom:12,
    backgroundColor:'white',color:'black',textAlign:'left',
    borderColor:'#0000ff'
  },
   
   
    tInput:{
      width:'80%',
      marginTop:10,
      borderWidth:2,
      borderColor:'#0000ff',
      borderRadius:5,
      marginBottom:12,
    backgroundColor:'gray',color:'white',textAlign:'center'},
    tText:{color:'white',textAlign:'center',fontFamily:fonts.SemiBold,width:'80%'},
    drop:{color:'black',fontSize:20,width:'80%'},
    selectT:{fontSize:20,fontFamily:fonts.Bold,color:'black',width:'80%'}


});

//make this component available to the app
export default DateHeure;
