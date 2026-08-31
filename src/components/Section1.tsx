//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View,Alert, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Button } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import Geolocation from '@react-native-community/geolocation';
import { fonts } from '../fonts';
import useAuth from '../utilities/hook/useAuth';

import AntDesign from 'react-native-vector-icons/AntDesign';
import { ActivityIndicator } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';



// create a component

Icon.loadFont();


const Section1 = ({navigation}) => {
      const resetTimer = useInactivity();

  const auth=useAuth()
  const [date, setDate] = useState(new Date())
  const [heure, setHeure] = useState('')
  const [longitude,setLongitude]=useState('')
  const [loading,setLoading]=useState(true)
  const [ld,setLd]=useState(false)
  const [indicator,setI]=useState(false)

  const [latitude,setLatitude]=useState('')
  const [precision,setPrecision]=useState('')
  const [codeRegion,setCodeRegion]=useState('')
  const [nomRegion,setNomRegion]=useState('')
  const [codeProvince,setCodeProvince]=useState('')
  const [nomProvince,setNomProvince]=useState('')
  const [codeCommune,setCodeCommune]=useState('')
  const [nomCommune,setNomCommune]=useState('')
  const [agence,setAgence]=useState('ISSP')

  const [localite,setLocalite]=useState('')
  const [residence,setResidence]=useState('')
  const [qt,setQt]=useState(false)
  const [edit,setEdit]=useState(false)
  const [residence2,setResidence2]=useState('')

  const [zoneDenombrement,setZoneDenombrement]=useState('')
  const [chargement, setChargement] = useState(false);
  const [chargement2, setChargement2] = useState(false);

  const [quartier,setQuartier]=useState('')
  const [taille,setTaille]=useState('')
  const [numero,setNumero]=useState('')

 

  const refreshGps=()=>{
    setLd(true)
    setI(true)
    setLoading(true)
    setEdit(false)
    Geolocation.getCurrentPosition(
      //Will give you the current location
      (position) => {
        
        //getting the Longitude from the location json
        const currentLongitude =
          JSON.stringify(position.coords.longitude);
    
        //getting the Latitude from the location json
          const currentLatitude =
          JSON.stringify(position.coords.latitude);
  
          const currentPrecision = JSON.stringify((position.coords.accuracy))
         // JSON.stringify((position.coords.accuracy)).substring(0,JSON.stringify((position.coords.accuracy)).indexOf('.'));
            setLatitude(currentLatitude)
            setLongitude(currentLongitude)
            setPrecision(currentPrecision)
            setLoading(false)
            setI(false)
            setLd(false)
            setEdit(true)
       }, (error) =>{
        setLoading(false)
        setLd(false)
        setI(false)
        setEdit(true)
         console.log(error.message)
        }, { 
         enableHighAccuracy: true, timeout: 15000, maximumAge: 1000 

       }
    );

  }

useEffect(()=>{

 setZoneDenombrement(auth?.localiteCourante.libelleLocalite)
 if(auth?.localiteCourante.libelleLocalite.split('_')[0]){
  setLocalite(auth?.localiteCourante.libelleLocalite.split('_')[0])
 }
},[zoneDenombrement])


useEffect(()=>{
  navigation.setOptions({headerRight: () => (
    <View style={{flexDirection:'row'}}>

{auth?.edition=="Oui"? (<View style={{marginRight:30}}>
  <AntDesign onPress={()=>{ 
     setChargement2(true)
  navigation.navigate("Recapitulatif des données saisies")
  
  }} style={{}}   color="green" name="caretright" size={30} />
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


const getAgence=async ()=>{
  let ag:any=  await AsyncStorage.getItem('agence')
  setAgence(ag)
}

 const getData=async ()=>{
   const key= await getRealmKey2()
     let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
  let section1= realm.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  if (section1.length>0) {
    setQuartier(section1[0].quartier)
    //console.log('Section 1 :::::: ',section1[0])
    setEdit(true)
    
  
    setLatitude(section1[0].latitude)
    setLongitude(section1[0].longitude)
    setPrecision(section1[0].precision)
    setLoading(false)
    //console.log("Section 1",section1)
  
} else{
  if(agence=="ISSP"){
    setLd(true)
  Geolocation.getCurrentPosition(
   
    //Will give you the current location
    (position) => {
     
      //getting the Longitude from the location json
      const currentLongitude =
        JSON.stringify(position.coords.longitude);
  
      //getting the Latitude from the location json
      const currentLatitude =
        JSON.stringify(position.coords.latitude);

        const currentPrecision =JSON.stringify((position.coords.accuracy))
       // JSON.stringify((position.coords.accuracy)).substring(0,JSON.stringify((position.coords.accuracy)).indexOf('.'));

          setLatitude(currentLatitude)
          setLongitude(currentLongitude)
          setPrecision(currentPrecision)
          setLoading(false)
          setLd(false)
          setEdit(true)
         
     }, (error) =>{
      setLoading(false)
      setLd(false)
      setEdit(true)
      console.log(error.message)}, { 
       enableHighAccuracy: true, timeout: 15000, maximumAge: 1000 
     }
  );

  }
  
}
/*else{

  let exist=realm.objects("date_debut").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  realm.write(()=>{
    realm.create('date_debut', {
      numeroMenage:auth?.menageCourant.code,
      heure:date.toISOString().split('T')[1].split('.')[0].substring(0,5),
      date:date.toISOString().split('T')[0],

     
    })
    ; 
  })
}*/
  //console.log("Section 1",section1)
  setCodeRegion(auth?.localiteCourante['codeRegion'])
  setNomRegion(auth?.localiteCourante['nomRegion'])
  setCodeProvince(auth?.localiteCourante['codeProvince'])
  setNomProvince(auth?.localiteCourante['nomProvince'])
  setCodeCommune(auth?.localiteCourante['codeCommune'])
  setNomCommune(auth?.localiteCourante['nomCommune'])
  setNumero(auth?.menageCourant['code'].toString())
  setTaille(auth?.menageCourant['tailleMenage'].toString())
  setResidence(auth?.localiteCourante['milieuResidence'])

  if(residence=='Urbain'){
    setResidence2('1')
  }
  else if(residence=='Rural'){
    setResidence2('2')
  }

  realm.close()

   
 }

useEffect(()=>{
  getAgence()
  getData()
  


},[])


  

    return (
      <ScrollView>

<View style={styles.container}>

   { /*<Text style={styles.tText}>Code région *</Text>

            <TextInput 
            value={codeRegion}
              placeholder='Code région' 
              editable={false}
              placeholderTextColor={'black'}
              style={styles.tInput}
              onChangeText={(value)=>{setCodeRegion(value)}}
              
              />
               <Text style={styles.tText}>Nom région *</Text>

<TextInput 
  placeholder='Nom région' 
  value={nomRegion}
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{setNomRegion(value)}}
  
  />



<Text style={styles.tText}>Code province *</Text>

<TextInput 
value={codeProvince}
  placeholder='Code province' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{setCodeProvince(value)}}
  
  />
   <Text style={styles.tText}>Nom province *</Text>

<TextInput 

value={nomProvince}
placeholder='Nom province' 
editable={false}
placeholderTextColor={'black'}
style={styles.tInput}
onChangeText={(value)=>{setNomProvince(value)}}

/>

<Text style={styles.tText}>Code commune ou arrondissement *</Text>

<TextInput 
value={codeCommune}
  placeholder='Code commune ou arrondissement' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
   
    setCodeCommune(value)}}
  
  />
   <Text style={styles.tText}>Nom commune ou arrondissement *</Text>

<TextInput 
value={nomCommune}
placeholder='Nom commune ou arrondissement' 
editable={false}
placeholderTextColor={'black'}
style={styles.tInput}

onChangeText={(value)=>{setNomCommune(value)}}

/>

<Text style={styles.tText}>Milieu de résidence *</Text>

<TextInput 
value={residence}
  placeholder='Milieu de résidence' 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  onChangeText={(value)=>{
    if(value=='Urbain'){
      setResidence2('1')
    }
    else if(value=='Rural'){
      setResidence2('2')
    }
    setResidence(value)}}
  
  />

   <Text style={styles.tText}>Nom localité(village/secteur) *</Text>

<TextInput 

value={localite}
onChangeText={(value)=>{setLocalite(value)}}
placeholder='Nom localité(village/secteur)' 
editable={false}
placeholderTextColor={'black'}
style={styles.tInput}

/>*/}

{
 /*auth?.localiteCourante.zd? (

 
 <View>

<Text style={styles.tText}>Zone de denombrement *</Text>

<TextInput 
editable={false}
onChangeText={(value)=>{setZoneDenombrement(value)}}
value={zoneDenombrement}
  placeholder='Zone de denombrement' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
 </View>):(null)*/
}

{agence=="ISSP" ?(<View><Text style={(quartier.length==0 && ld==false)?[styles.tText,{color:'red'}]:styles.tText}> <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10. </Text> Nom quartier/hameau de culture *</Text>
{qt && quartier.length<2?(<Text style={{color:'red'}}>Au moins deux caractères</Text>):(null)}</View>):(null)}


{agence=="ISSP" ?(<TextInput 

onChangeText={(value)=>{
  resetTimer()
  setQuartier(value)}}
value={quartier}
  placeholder='Nom quartier/hameau de culture' 
  onFocus={()=>{setQt(true)}}
  placeholderTextColor={'black'}
  style={[styles.tInput2, {backgroundColor:'white'}]}
  
  />):(null)}
  {/*<Text style={styles.tText}>Numéro d'enregistrement du ménage *</Text>

<TextInput 
value={numero}

onChangeText={(value)=>{setNumero(value)}}
  placeholder="Numéro d'enregistrement du ménage" 
  editable={false}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
/>*/}


             
               
            {agence=="ISSP"?(<View>
              <Text style={{color:'black',textAlign:'center',fontSize:20}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q11. </Text> Coordonnées GPS</Text>
              {edit?(<>
              <View style={{alignItems:'center',marginTop:10,marginBottom:5}}>
              <TouchableOpacity onPress={()=>{
                refreshGps()
              }}>
                  <AntDesign style={{paddingLeft:30}} color="black" name="retweet" size={30} />

              </TouchableOpacity>
              </View>
              
              </>):(null)}

              {indicator ?(<>
      <ActivityIndicator color='red' size={50}/>
      </>):(null)}
              
                <Text style={styles.tText}>Longitude</Text>

<TextInput 
 value={longitude}
  placeholder="Longitude" 
  editable={false}
  placeholderTextColor={'black'}
  style={[styles.tInput2, {backgroundColor:'gray'}]}
  onChangeText={(value)=>{setLongitude(value)}}
  
  />

<Text style={styles.tText}>Latitude</Text>

<TextInput 
 value={latitude}
 editable={false}
  placeholder="Latitude" 
  onChangeText={(value)=>{setLatitude(value)}}
  
  placeholderTextColor={'black'}
  style={[styles.tInput2, {backgroundColor:'gray'}]}
  
  />
{chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

         
<Text style={styles.tText}>Précision en mètre</Text>

<TextInput 
 value={precision}
  placeholder="Précision" 
  editable={false}
  placeholderTextColor={'black'}
  style={[styles.tInput2, {backgroundColor:'gray'}]}
  onChangeText={(value)=>{setPrecision(value)}}
  
  />
            </View>):(null)  }

<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q3_1. </Text> Taille du ménage (Pré-identifiée) *</Text>

<TextInput 
editable={false}
onChangeText={(value)=>{setTaille(value)}}
value={taille}
  placeholder="Taille du ménage" 
 
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  
  />         
              

  <View style={{flexDirection:"row",width:'90%',alignItems:'center',justifyContent:'center'}}>
 {/* <TouchableOpacity

style={{
backgroundColor:'grey',
borderWidth:1,
borderRadius:5,
width:120,
height:50,
paddingTop:10,
marginBottom:10,


}}
onPress={()=>{navigation.navigate('Sections')}}>
  
{ 
}  
<Text 
 style={{textAlign:'center',
color:'white',fontSize:20}}>

SECTIONS
</Text>
</TouchableOpacity>*/}

  {/*<TouchableOpacity
 style={{
     backgroundColor:'grey',
     borderWidth:1,
     borderRadius:5,
     width:90,
     height:50,
     paddingTop:10,
     marginBottom:10,
     marginRight:5
     }}
     onPress={()=>{

      let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm'})
   exist=realm.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
    console.log("section1 existante",exist[0].codeEnqueteur)
  
    realm.write(() => {
     
      exist[0].longitude=longitude,
      exist[0].latitude=latitude,
      exist[0].codeCommune=codeCommune,
      exist[0].codeProvince=codeProvince,
      exist[0].codeRegion=codeRegion,
      exist[0].nomCommune=nomCommune,
      exist[0].nomRegion=nomRegion,
      exist[0].nomProvince=nomProvince,
      exist[0].localite=localite,
      exist[0].residence=residence,
      exist[0].quartier=quartier,
      exist[0].zoneDenombrement=zoneDenombrement
      
     
    }

      
 
 )

  customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section1', {
        numeroMenage:auth?.menageCourant.code,
        longitude:longitude,
        latitude:latitude,
        codeCommune:codeCommune,
        codeProvince:codeProvince,
        codeRegion:codeRegion,
        nomCommune:nomCommune,
        nomRegion:nomRegion,
        nomProvince:nomProvince,
        localite:localite,
        residence:residence,
        quartier:quartier,
        zoneDenombrement:zoneDenombrement
  
       
      })
      ; 
    })
    realm.close()

  }

     }}>
              <AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

    
</TouchableOpacity>*/}
  {/*(codeCommune.length==0|| codeRegion.length==0 ||
  nomRegion.length==0 || 
  codeProvince.length==0 || 
  nomProvince.length==0 ||
  codeCommune.length==0 || 
  nomCommune.length==0 ||
  localite.length==0 || 
  taille.length==0 ||
  numero.length==0 || 
  quartier.length==0 ||
 residence.length==0)? styles.nextPasOk:*/}
 {/*
 
 
  disabled={
       codeRegion.length==0 ||
      nomRegion.length==0 || 
      codeProvince.length==0 || 
      nomProvince.length==0 ||
      codeCommune.length==0 || 
      nomCommune.length==0 ||
      localite.length==0 || 
      taille.length==0 ||
      numero.length==0 || 
      quartier.length==0 ||
     residence.length==0}*/}

<TouchableOpacity
 style={
  
 [styles.netxOk,{marginRight:10}]}

    
     onPress={async ()=>{
      await AsyncStorage.setItem('TAILLE',taille)

      let exist:any=[]
       const key:any=await getRealmKey2()
      let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
       exist=realm.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
       // console.log("section1 existante province",exist[0].codeProvince)
      
        realm.write(() => {
         
          exist[0].longitude=longitude,
          exist[0].latitude=latitude,
          exist[0].precision=precision,
          exist[0].codeCommune=codeCommune,
          exist[0].codeProvince=codeProvince,
          exist[0].codeRegion=codeRegion,
          exist[0].nomCommune=nomCommune,
          exist[0].nomRegion=nomRegion,
          exist[0].nomProvince=nomProvince,
          exist[0].localite=localite,
          exist[0].residence=residence,
          exist[0].quartier=quartier.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
          exist[0].taille=taille,
          exist[0].zoneDenombrement=zoneDenombrement
          
         
        }
    
          
     
     )
    
     // customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section1', {
            numeroMenage:auth?.menageCourant.code,
            longitude:longitude,
            latitude:latitude,
            precision:precision,
            codeCommune:codeCommune,
            codeProvince:codeProvince,
            codeRegion:codeRegion,
            nomCommune:nomCommune,
            nomRegion:nomRegion,
            nomProvince:nomProvince,
            localite:localite,
            residence:residence,
            quartier:quartier.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
            zoneDenombrement:zoneDenombrement,
            taille:taille
           
          })
          ; 
        })
      
    
      }
      realm.close()
      customAlert("Sauvegarde effectuée")

      // navigation.navigate('Liste des membres')
       
       }}>
   {/* <Text style={{textAlign:'center',color:'white',fontSize:20}}>
       SECTION SUIVANTE
    </Text>*/}
                  <AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>



<TouchableOpacity
 style={
  (agence=="ISSP" && ( quartier.length<2 || loading ))? styles.nextPasOk:
 styles.netxOk}
 disabled={
  agence=="ISSP" && 
 (quartier.length==0||loading)
}
    
     onPress={async ()=>{
      await AsyncStorage.setItem('TAILLE',taille)
     setChargement(true)
      let exist:any=[]
      const key:any=await getRealmKey2()
      let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
       exist=realm.objects("section1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
     
      if(exist.length>0){
        
        
       // console.log("section1 existante province",exist[0].codeProvince)
      
        realm.write(() => {
         
          exist[0].longitude=longitude,
          exist[0].latitude=latitude,
          exist[0].precision=precision,
          exist[0].codeCommune=codeCommune,
          exist[0].codeProvince=codeProvince,
          exist[0].codeRegion=codeRegion,
          exist[0].nomCommune=nomCommune,
          exist[0].nomRegion=nomRegion,
          exist[0].nomProvince=nomProvince,
          exist[0].localite=localite,
          exist[0].residence=residence,
          exist[0].quartier=quartier.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
          exist[0].taille=taille,
          exist[0].zoneDenombrement=zoneDenombrement
          
         
        }
    
          
     
     )
    
     // customAlert("Enregistrement reussi")
      }
      else{
        realm.write(()=>{
          realm.create('section1', {
            numeroMenage:auth?.menageCourant.code,
            longitude:longitude,
            latitude:latitude,
            precision:precision,
            codeCommune:codeCommune,
            codeProvince:codeProvince,
            codeRegion:codeRegion,
            nomCommune:nomCommune,
            nomRegion:nomRegion,
            nomProvince:nomProvince,
            localite:localite,
            residence:residence,
            quartier:quartier.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '').toUpperCase(),
            zoneDenombrement:zoneDenombrement,
            taille:taille
           
          })
          ; 
        })
      
    
      }
      realm.close()
      setChargement(false)
       navigation.navigate('Liste des membres')
       
       }}>
   {/* <Text style={{textAlign:'center',color:'white',fontSize:20}}>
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
    tInput2:{ borderWidth:2,
      width:'90%',
      marginTop:10,
      borderRadius:5,
      marginBottom:12,
      borderColor:'#0000ff',
   color:'black'},
    tText:{
    color:'#0F172A',
    textAlign:'left',
    fontFamily:fonts.SemiBold,
    fontSize:14,
    marginBottom:6,
    marginTop:10,
    lineHeight:20,
  },

    shadow: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 6},
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
      },
      header: {
        flexDirection: 'row',
        
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F6F6F6',
      },
      headerTitle: {color: '#000', fontWeight: 'bold', fontSize: 16},
      saveAreaViewContainer: {flex: 1, backgroundColor: '#FFF'},
      viewContainer: {flex: 1,  backgroundColor: '#FFF'},
      scrollViewContainer: {
        flexGrow: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: '10%',
        paddingBottom: '20%',
      },
    
      dropdown1BtnStyle: {
        width: '80%',
        height: 50,
        backgroundColor: '#FFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#444',
      },
      dropdown1BtnTxtStyle: {color: '#444', textAlign: 'left'},
      dropdown1DropdownStyle: {backgroundColor: '#EFEFEF'},
      dropdown1RowStyle: {backgroundColor: '#EFEFEF', borderBottomColor: '#C5C5C5'},
      dropdown1RowTxtStyle: {color: '#444', textAlign: 'left'},
    
      dropdown2BtnStyle: {
        width: '80%',
        height: 50,
        backgroundColor: '#444',
        borderRadius: 8,
      },
      dropdown2BtnTxtStyle: {
        color: '#FFF',
        textAlign: 'center',
        fontWeight: 'bold',
      },
      dropdown2DropdownStyle: {
        backgroundColor: '#444',
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
      },
      dropdown2RowStyle: {backgroundColor: '#444', borderBottomColor: '#C5C5C5'},
      dropdown2RowTxtStyle: {
        color: '#FFF',
        textAlign: 'center',
        fontWeight: 'bold',
      },
    
      dropdown3BtnStyle: {
        width: '80%',
        height: 50,
        backgroundColor: '#FFF',
        paddingHorizontal: 0,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#444',
      },
      dropdown3BtnChildStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 18,
      },
      dropdown3BtnImage: {width: 45, height: 45, resizeMode: 'cover'},
      dropdown3BtnTxt: {
        color: '#444',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 24,
        marginHorizontal: 12,
      },
      dropdown3DropdownStyle: {backgroundColor: 'slategray'},
      dropdown3RowStyle: {
        backgroundColor: 'slategray',
        borderBottomColor: '#444',
        height: 50,
      },
      dropdown3RowChildStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 18,
      },
      dropdownRowImage: {width: 45, height: 45, resizeMode: 'cover'},
      dropdown3RowTxt: {
        color: '#F1F1F1',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 24,
        marginHorizontal: 12,
      },
    
      dropdown4BtnStyle: {
        width: '50%',
        height: 50,
        backgroundColor: '#FFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#444',
      },
      dropdown4BtnTxtStyle: {color: '#444', textAlign: 'left'},
      dropdown4DropdownStyle: {backgroundColor: '#EFEFEF'},
      dropdown4RowStyle: {backgroundColor: '#EFEFEF', borderBottomColor: '#C5C5C5'},
      dropdown4RowTxtStyle: {color: '#444', textAlign: 'left'},
});

//make this component available to the app
export default Section1;
