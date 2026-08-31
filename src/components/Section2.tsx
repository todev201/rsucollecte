//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Button, Alert } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Image, Input } from 'react-native-elements';

import { fonts } from '../fonts';
import AntDesign from 'react-native-vector-icons/AntDesign';
// create a component
import useAuth from '../utilities/hook/useAuth';
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';


Icon.loadFont();
const Section2 = ({navigation}) => {
      const resetTimer = useInactivity();

  const auth=useAuth()
  const [codeEnqueteur, setCodeEnqueteur] = useState('')
  const [nomEnqueteur, setNomEnqueteur] = useState('')
  const [prenomEnqueteur, setPrenomEnqueteur] = useState('')
  const [codeControleur, setCodeControleur] = useState('')
  const [prenomControleur, setPrenomControleur] = useState('')
  const [nomControleur, setNomControleur] = useState('')
  const [contactControleur, setContactControleur] = useState('')

  const [key, setKey] = useState<any>();
  
  
  const getKey=async ()=>{
  // ,encryptionKey: new Uint8Array(key)
  const key = await getRealmKey2(); 
  setKey(key)// ta fonction avec SInfo

  }

  useEffect(()=>{
      //getKey()
      setCodeControleur(auth?.enqueteurCourant.codeControleur)
      setContactControleur(auth?.enqueteurCourant.contactControleur)
      setNomControleur(auth?.enqueteurCourant.nomControleur)
      setPrenomControleur(auth?.enqueteurCourant.prenomControleur)

      setCodeEnqueteur(auth?.enqueteurCourant.codeEnqueteur.toString())
      setNomEnqueteur(auth?.enqueteurCourant.nomEnqueteur)
      setPrenomEnqueteur(auth?.enqueteurCourant.prenomEnqueteur)

  },[])
    return (
      <ScrollView>
   <View style={styles.container}>
   
   <Text style={styles.tText}>Code enqueteur *</Text>

<TextInput 
  placeholder='Code enqueteur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}

  value={codeEnqueteur}
  onChangeText={(value)=>{setCodeEnqueteur(value)}}
  
  />

<Text style={styles.tText}>Nom enqueteur *</Text>

<TextInput 
  value={nomEnqueteur}
  onChangeText={(value)=>{setNomEnqueteur(value)}}
  placeholder='Nom enqueteur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text style={styles.tText}>Prénom enqueteur *</Text>

<TextInput 

value={prenomEnqueteur}
onChangeText={(value)=>{setPrenomEnqueteur(value)}}
  placeholder='Prénom enqueteur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text style={styles.tText}>Code controleur *</Text>

<TextInput 

value={codeControleur}
onChangeText={(value)=>{setCodeControleur(value)}}
  placeholder='Code controleur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text style={styles.tText}>Nom controleur *</Text>

<TextInput 
 value={nomControleur}
 onChangeText={(value)=>{setNomControleur(value)}}
  placeholder='Nom controleur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text style={styles.tText}>Prénom controleur *</Text>

<TextInput 

value={prenomControleur}
onChangeText={(value)=>{setPrenomControleur(value)}}
  placeholder='Prénom controleur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text style={styles.tText}>Contact controleur *</Text>

<TextInput 
 value={contactControleur}
 onChangeText={(value)=>{setContactControleur(value)}}
  placeholder='Contact controleur' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

  



  

<View style={{flexDirection:'row',marginTop:40,marginBottom:20,alignItems:'center',justifyContent:'center',width:'90%'}}>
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
onPress={()=>{navigation.navigate('Identification du ménage')}}>
  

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
marginRight:10

}}

onPress={()=>{



  let exist:any=[]
      let realm = new Realm({path: 'rsucollecte.realm'})
       exist=realm.objects("section2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
        console.log("section2 existante",exist[0].codeEnqueteur)
      
        realm.write(() => {

          exist[0].codeEnqueteur=codeEnqueteur,
          exist[0].nomEnqueteur=nomEnqueteur,
          exist[0].codeControleur=codeControleur,
          exist[0].contactControleur=contactControleur,
          exist[0].nomControleur=nomControleur,
          exist[0].prenomControleur=prenomControleur,
          exist[0].prenomEnqueteur=prenomEnqueteur
         
         
          
         
        }
    
          
     
     )
    
      customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section2', {
            numeroMenage:auth?.menageCourant.code,
            codeEnqueteur:codeEnqueteur,
            nomEnqueteur:nomEnqueteur,
            codeControleur:codeControleur,
            contactControleur:contactControleur,
            nomControleur:nomControleur,
            prenomControleur:prenomControleur,
            prenomEnqueteur:prenomEnqueteur
      
           
          })
          ; 
        })
        realm.close()
    
      }



}}>

<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />}
</TouchableOpacity>*/}
{/** ( codeEnqueteur.length==0 ||
  codeControleur.length==0||
  nomEnqueteur.length==0 ||
  nomControleur.length==0||
  prenomEnqueteur.length==0 ||
  prenomControleur.length==0||
  contactControleur.length==0)? styles.nextPasOk : */}

  {/**disabled={
  codeEnqueteur.length==0 ||
   codeControleur.length==0||
   nomEnqueteur.length==0 ||
   nomControleur.length==0||
   prenomEnqueteur.length==0 ||
   prenomControleur.length==0||
   contactControleur.length==0 } */}
<TouchableOpacity
style={styles.netxOk}


onPress={()=>{
/*
  let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm'})
   exist=realm.objects("section2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
    console.log("section2 existante",exist[0].codeEnqueteur)
  
    realm.write(() => {

      exist[0].codeEnqueteur=codeEnqueteur,
      exist[0].nomEnqueteur=nomEnqueteur,
      exist[0].codeControleur=codeControleur,
      exist[0].contactControleur=contactControleur,
      exist[0].nomControleur=nomControleur,
      exist[0].prenomControleur=prenomControleur,
      exist[0].prenomEnqueteur=prenomEnqueteur
     
     
      
     
    }

      
 
 )

  
  }
  else{
    realm.write(()=>{
      realm.create('section2', {
        numeroMenage:auth?.menageCourant.code,
        codeEnqueteur:codeEnqueteur,
        nomEnqueteur:nomEnqueteur,
        codeControleur:codeControleur,
        contactControleur:contactControleur,
        nomControleur:nomControleur,
        prenomControleur:prenomControleur,
        prenomEnqueteur:prenomEnqueteur
  
       
      })
      ; 
    })
    realm.close()

  }



  auth?.section2Edit({
    codeEnqueteur:codeEnqueteur,
    nomEnqueteur:nomEnqueteur,
    codeControleur:codeControleur,
    contactControleur:contactControleur,
    nomControleur:nomControleur,
    prenomControleur:prenomControleur,
    prenomEnqueteur:prenomEnqueteur,
    coupon:auth?.menageCourant['coupon']
   
  })*/
  navigation.navigate('Liste des membres')
  //navigation.navigate('Membres du ménage (1/2)')
}
}
  
  >
{/*<Text style={{textAlign:'center',color:'white',fontSize:20}}>
SECTION SUIVANTE 
</Text>*/}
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
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6FB',
  },
    netxOk:{ 
      backgroundColor:'grey',
      borderWidth:1,
      borderRadius:5,
      width:90,
      height:50,
      paddingTop:10,
      marginBottom:10},
      nextPasOk:{
        
        borderWidth:1,
        borderRadius:5,
        width:90,
        height:50,
        paddingTop:10,
        marginBottom:10,
        backgroundColor:'#b22222'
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
export default Section2;
