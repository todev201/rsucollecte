//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert, Button, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Input } from 'react-native-elements';
import { fonts } from '../fonts';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import { SelectList } from 'react-native-dropdown-select-list';
import Dialog from "react-native-dialog";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';

// create a component
const dataOrdi=[
    { key: '1#Oui', value: 'Oui' },
    { key: '2#Non', value: 'Non' }
   
  ]
Icon.loadFont();
const Section6_2 = ({navigation}) => {
      const resetTimer = useInactivity();

    let section3_2:any=[]
    let section3_1:any=[]
    let section3_2Copy:any=[]
    let section3_1Copy:any=[]
    let membres:any=[]
  

  const loadMembers=async ()=>{
    //console.log('reload')
    const key :any=await getRealmKey2()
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
         membres.push({key:section3_1Copy[i].age})
        }  
  }
  
 }
    
    let x=membres.filter(function(el:any){
      return Number(el.key)>=0 &&  Number(el.key)<=14
    })
   // console.log("Le x  : ",x)
    setMineur(x.length.toString())
 
    
   
    //console.log("Les membres deja dans la base : ",membres)
    realm.close()
  }
    const auth = useAuth();
    const[confirm,setConfirm]=useState(false)
    const[bienNonPro, setBienNonPro]=useState('')

    const[auto,setAuto]=useState('')
    const[moto,setMoto]=useState('')
    const[velo,setVelo]=useState('')
    const[television,setTelevision]=useState('')
    const[posteRadio,setPosteRadio]=useState('')
    const[microOnde,setMicroOnde]=useState('')
    const [defaultOrdi, setDefaultOrdi] = useState({key:'',value:''});
    const[ordi,setTOrdi]=useState('')

    const[climatiseur,setClimatiseur]=useState('')
    const[telephoneMobil,setTelephoneMobil]=useState('')
    const[ventilateurBrasseur,setVentilateurBrasseur]=useState('')

    const[cuisiniere,setCuisiniere]=useState('')
    const[foyerAmeliore,setFoyerAmeliore]=useState('')
    const[matelas,setMatelas]=useState('')

    const [chargement, setChargement] = useState(false);


    const[mineur,setMineur]=useState('')

    const[decodeur,setDecodeur]=useState('')
    const[plaqueSolaire,setPlaqueSolaire]=useState('')
    const [agence, setAgence] = useState('ISSP');
  

    const getAgence=async ()=>{
      let ag:any=  await AsyncStorage.getItem('agence')
      setAgence(ag)
    }
  const getData=async ()=>{
    const key :any=await getRealmKey2()
      let exist:any=[]
        let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
         exist=realm.objects("section6_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
         if (exist.length>0) {

          if(agence=="ISSP"){
            let x2=dataOrdi.filter(function(el){
              return el.key==exist[0].possedeOrdi
            })
            //console.log("x1",x1[0])
            setDefaultOrdi(x2[0])
           setAuto(exist[0].auto)
           setClimatiseur(exist[0].climatiseur)
           setCuisiniere(exist[0].cuisiniere)
           setDecodeur(exist[0].decodeur)
           setBienNonPro(exist[0].bienNonPro)
           setFoyerAmeliore(exist[0].foyerAmeliore)
           setMatelas(exist[0].matelas)
           setMoto(exist[0].moto)
           setPlaqueSolaire(exist[0].plaqueSolaire)
           setPosteRadio(exist[0].posteRadio)
           setTelephoneMobil(exist[0].telephoneMobil)
           setVentilateurBrasseur(exist[0].ventilateurBrasseur)
           setTelevision(exist[0].television)
           setVelo(exist[0].velo)
           setMicroOnde(exist[0].microOnde)
          }

          else{

           
            //console.log("x1",x1[0])
           setBienNonPro(exist[0].bienNonPro)
           setFoyerAmeliore(exist[0].foyerAmeliore)
           setMatelas(exist[0].matelas)
           setPlaqueSolaire(exist[0].plaqueSolaire)
           setPosteRadio(exist[0].posteRadio)
           setVentilateurBrasseur(exist[0].ventilateurBrasseur)


          }

            // console.log("Section6_2======>",exist[0])
             
         }
       realm.close() 
  }

    useEffect(()=>{
   
      getAgence()
        loadMembers()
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
<Text style={{color:'black',textAlign:'center',fontFamily:fonts.Bold,fontSize:20}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q. </Text>Biens non productifs</Text>
   {agence=="ISSP"? (<View>
  
   

  <Text style={( auto.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_01. </Text> Nombre d'autos *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={styles.tInput}

value={auto}

onChangeText={(value)=>{
  resetTimer()

  if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
    customAlert("Invalide","Ce nombre n'est pas valide")
    setAuto("")   }
    else if(value.includes(".")){
      customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
      setAuto("")
    }
    else{
      setAuto(value)
      if(Number(value)>10){
        setConfirm(true)
      }
    }


   
}}
/>
   <Text style={( moto.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_02. </Text> Nombre de  motos *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={styles.tInput}

value={moto}

onChangeText={(value)=>{
  resetTimer()

  if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
    customAlert("Invalide","Ce nombre n'est pas valide")
    setMoto("")   }
    else if(value.includes(".")){
      customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
      setMoto("")
    }
    else{
      setMoto(value)
      if(Number(value)>10){
        setConfirm(true)
      }
    }



   
}}
/>
   <Text style={( microOnde.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_07. </Text> Nombre de micro-ondes *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={styles.tInput}

value={microOnde}

onChangeText={(value)=>{
  resetTimer()

  if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
    customAlert("Invalide","Ce nombre n'est pas valide")
    setMicroOnde("")   }
    else if(value.includes(".")){
      customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
      setMicroOnde("")
    }
    else{
      setMicroOnde(value)
      if(Number(value)>10){
        setConfirm(true)
      }
    }


  
}}
/>


<View style={{paddingTop:5}}>
<Text style={( ordi.length==0)?[styles.tText,{color:'red'}]:styles.tText}>

  
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_14. </Text>
    Le ménage possède t-il un ordinateur ? *</Text>

<SelectList
save={'key'}
defaultOption={defaultOrdi}
maxHeight={200}
inputStyles={styles.selectT}
setSelected={(value)=>{setTOrdi(value)}}
     boxStyles={styles.select}
     dropdownTextStyles={styles.drop}

         placeholder={"Selectionner une réponse"}
          data={dataOrdi}
    />

</View>

   <Text style={( velo.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_03. </Text> Nombre de vélos *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 
value={velo}

onChangeText={(value)=>{
  resetTimer()

  if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
    customAlert("Invalide","Ce nombre n'est pas valide")
    setVelo("")   }
    else if(value.includes(".")){
      customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
      setVelo("")
    }

    else{
      setVelo(value)
      if(Number(value)>10){
        setConfirm(true)
      }
    }


   
}}
placeholderTextColor={'black'}
style={styles.tInput}

/>
   <Text style={( television.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_04. </Text> Nombre de télévisions *</Text>
       <TextInput 
       keyboardType='numeric'
placeholder='' 

placeholderTextColor={'black'}
style={styles.tInput}

value={television}

onChangeText={(value)=>{
  resetTimer()

  if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
    customAlert("Invalide","Ce nombre n'est pas valide")
    setTelevision("")   }
    else if(value.includes(".")){
      customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
      setTelevision("")
    }
    else{
      setTelevision(value)
      if(Number(value)>10){
        setConfirm(true)
      }
    }

  
}}
/></View>):(null) 
 
  }


     <Text style={( posteRadio.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_05. </Text>Nombre de postes radio *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={posteRadio}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPosteRadio("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPosteRadio("")
      }
      else{
        setPosteRadio(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }



    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
  <Text style={( ventilateurBrasseur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_06_1. </Text>Ventilateurs/Brasseurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  value={ventilateurBrasseur}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setVentilateurBrasseur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setVentilateurBrasseur("")
      }

      else{
        setVentilateurBrasseur(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
{ agence=="ISSP"? (<View><Text style={( climatiseur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_06. </Text>Nombre de climatiseurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  value={climatiseur}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setClimatiseur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setClimatiseur("")
      }

      else{
        setClimatiseur(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />




     <Text style={( telephoneMobil.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_07. </Text>Nombre de téléphones mobiles *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={telephoneMobil}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setTelephoneMobil("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setTelephoneMobil("")
      }

      else{
        setTelephoneMobil(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /><Text style={( cuisiniere.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_08. </Text>Nombre de cuisinières (gaz,electrique) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  value={cuisiniere}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setCuisiniere("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setCuisiniere("")
      }

      else{
        setCuisiniere(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }

      
  }}
  /></View>):(null)
     
  }

 
    {/*<View>
      <Text style={( ventilateurBrasseur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>206_1. </Text>Ventilateurs/Brasseurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  value={ventilateurBrasseur}

  onChangeText={(value)=>{
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setVentilateurBrasseur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setVentilateurBrasseur("")
      }

      else{
        setVentilateurBrasseur(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

    </View>*/}
  
  
  <Text style={( foyerAmeliore.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_09. </Text>Nombre de foyers améliorés *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}

  value={foyerAmeliore}

  onChangeText={(value)=>{
  resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setFoyerAmeliore("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setFoyerAmeliore("")
      }
      else{
        setFoyerAmeliore(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


     
  }}
  
  /><Text style={( matelas.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_10. </Text>Nombre de matelas *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 

  value={matelas}

  onChangeText={(value)=>{
    resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setMatelas("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setMatelas("")
      }

      else{
        setMatelas(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


     
  }}
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
    { agence=="ISSP"? (<View><Text style={( decodeur.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_11. </Text>Nombre de décodeurs *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  
  value={decodeur}

  onChangeText={(value)=>{
    resetTimer()
    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setDecodeur("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setDecodeur("")
      }

      else{
        setDecodeur(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


     
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /></View>):(null)
     }
     <Text style={( plaqueSolaire.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_12. </Text>Nombre de panneaux solaires *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={plaqueSolaire}

  onChangeText={(value)=>{
 resetTimer()

    if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPlaqueSolaire("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPlaqueSolaire("")
      }
      else{
        setPlaqueSolaire(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }


     
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /><Text style={styles.tText}>
        <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S6Q2_13. </Text>
       Nombre de biens non productifs possédés par votre ménage *</Text>

<TextInput 
 value={(Number(auto)+Number(moto)+Number(ventilateurBrasseur)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString()}
 editable={false}
 onChangeText={()=>{
   setBienNonPro((Number(auto)+Number(moto)+Number(ventilateurBrasseur)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString())
 }}

placeholderTextColor={'black'}
style={[styles.tInput,{backgroundColor:'grey'}]}

/>
     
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
     
    {chargement ?(<ActivityIndicator color={'red'} size={50} />):(null)}  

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
   const key :any=await getRealmKey2()
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section6_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("section6_2 superficie velo possedee",exist[0].velo)
  
    realm.write(() => {

       exist[0].auto=auto,
       exist[0].moto=moto,
       exist[0].velo=velo,
       exist[0].bienNonPro=(Number(auto)+Number(moto)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString(),
       exist[0].television=television,
       exist[0].posteRadio=posteRadio,
       exist[0].climatiseur=climatiseur,
       exist[0].telephoneMobil=telephoneMobil,
       exist[0].cuisiniere=cuisiniere,
       exist[0].foyerAmeliore=foyerAmeliore,
       exist[0].matelas=matelas,
       exist[0].decodeur=decodeur,
       exist[0].plaqueSolaire=plaqueSolaire,
       exist[0].ventilateurBrasseur=ventilateurBrasseur,
       exist[0].microOnde=microOnde,
       exist[0].enfantsZeroQuatorze=mineur,
       exist[0].possedeOrdi=ordi

    
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section6_2', {
       numeroMenage:auth?.menageCourant.code,
       auto:auto,
       moto:moto,
       bienNonPro:(Number(auto)+Number(moto)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString(),
       velo:velo,
       television:television,
       posteRadio:posteRadio,
       climatiseur:climatiseur,
       telephoneMobil:telephoneMobil,
       cuisiniere:cuisiniere,
       foyerAmeliore:foyerAmeliore,
       matelas:matelas,
       decodeur:decodeur,
       plaqueSolaire:plaqueSolaire,
       microOnde:microOnde,
       ventilateurBrasseur:ventilateurBrasseur,
       enfantsZeroQuatorze:mineur,
       possedeOrdi:ordi
     
       
      })
      ; 
    })
   

  }
  realm.close()
  navigation.navigate("Possession de bien par le ménage (1/2)")}}>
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
     const key :any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
     exist=realm.objects("section6_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   
    if(exist.length>0){
      
      
    //  console.log("section6_2 superficie velo possedee",exist[0].velo)
    
      realm.write(() => {
 
         exist[0].auto=auto,
         exist[0].moto=moto,
         exist[0].velo=velo,
         exist[0].bienNonPro=(Number(auto)+Number(moto)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString(),
         exist[0].television=television,
         exist[0].posteRadio=posteRadio,
         exist[0].climatiseur=climatiseur,
         exist[0].telephoneMobil=telephoneMobil,
         exist[0].cuisiniere=cuisiniere,
         exist[0].foyerAmeliore=foyerAmeliore,
         exist[0].matelas=matelas,
         exist[0].decodeur=decodeur,
         exist[0].plaqueSolaire=plaqueSolaire,
         exist[0].microOnde=microOnde,
         exist[0].ventilateurBrasseur=ventilateurBrasseur,
         exist[0].enfantsZeroQuatorze=mineur,
         exist[0].possedeOrdi=ordi
  
      
   
       
      }
  
        
   
   )
  
    //customAlert("Enregistrement reussi")
    }
    else{
      realm.write(()=>{
        realm.create('section6_2', {
         numeroMenage:auth?.menageCourant.code,
         auto:auto,
         moto:moto,
         bienNonPro:(Number(auto)+Number(moto)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString(),
         velo:velo,
         television:television,
         posteRadio:posteRadio,
         climatiseur:climatiseur,
         telephoneMobil:telephoneMobil,
         cuisiniere:cuisiniere,
         foyerAmeliore:foyerAmeliore,
         ventilateurBrasseur:ventilateurBrasseur,
         matelas:matelas,
         decodeur:decodeur,
         plaqueSolaire:plaqueSolaire,
         microOnde:microOnde,
         enfantsZeroQuatorze:mineur,
         possedeOrdi:ordi
       
         
        })
        ; 
      })
      realm.close()
  
    }

    customAlert("Sauvegarde effectuée")
    //navigation.navigate('Accès aux services sociaux de base')
    }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>




<TouchableOpacity
style={
  (
    
    foyerAmeliore.length==0||
    matelas.length==0||
    posteRadio.length==0||
    plaqueSolaire.length==0||
    ventilateurBrasseur.length==0||

    (agence=="ISSP" && (auto.length==0||
      moto.length==0||
      microOnde.length==0||
      velo.length==0||
      television.length==0||

    
      climatiseur.length==0||
      telephoneMobil.length==0||
      cuisiniere.length==0||
      decodeur.length==0||
      ordi.length==0))
     

     )?{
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
disabled={
  (
    
    foyerAmeliore.length==0||
    matelas.length==0||
    posteRadio.length==0||
    plaqueSolaire.length==0||
    ventilateurBrasseur.length==0||
    (agence=="ISSP" && (auto.length==0||
      moto.length==0||
      microOnde.length==0||
      velo.length==0||
      television.length==0||
     
      climatiseur.length==0||
      telephoneMobil.length==0||
      cuisiniere.length==0||
      decodeur.length==0||
      ordi.length==0))
     

     )
    }

onPress={async ()=>{
setChargement(true)
    let exist:any=[]
     const key :any=await getRealmKey2()
    let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
     exist=realm.objects("section6_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
   
    if(exist.length>0){
      
      
     // console.log("section6_2 superficie velo possedee",exist[0].velo)
    
      realm.write(() => {
 
         exist[0].auto=auto,
         exist[0].moto=moto,
         exist[0].velo=velo,
         exist[0].bienNonPro=(Number(auto)+Number(moto)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString(),
         exist[0].television=television,
         exist[0].posteRadio=posteRadio,
         exist[0].climatiseur=climatiseur,
         exist[0].telephoneMobil=telephoneMobil,
         exist[0].cuisiniere=cuisiniere,
         exist[0].foyerAmeliore=foyerAmeliore,
         exist[0].matelas=matelas,
         exist[0].decodeur=decodeur,
         exist[0].plaqueSolaire=plaqueSolaire,
         exist[0].microOnde=microOnde,
         exist[0].enfantsZeroQuatorze=mineur,
         exist[0].ventilateurBrasseur=ventilateurBrasseur,
         exist[0].possedeOrdi=ordi
  
      
   
       
      }
  
        
   
   )
  
    //customAlert("Enregistrement reussi")
    }
    else{
      realm.write(()=>{
        realm.create('section6_2', {
         numeroMenage:auth?.menageCourant.code,
         auto:auto,
         moto:moto,
         bienNonPro:(Number(auto)+Number(moto)+Number(velo)+Number(television)+Number(posteRadio)+Number(climatiseur)+Number(telephoneMobil)+Number(microOnde)+Number(cuisiniere)+Number(foyerAmeliore)+Number(matelas)+Number(decodeur)+Number(plaqueSolaire)).toString(),
         velo:velo,
         television:television,
         posteRadio:posteRadio,
         climatiseur:climatiseur,
         telephoneMobil:telephoneMobil,
         cuisiniere:cuisiniere,
         foyerAmeliore:foyerAmeliore,
         matelas:matelas,
         decodeur:decodeur,
         plaqueSolaire:plaqueSolaire,
         microOnde:microOnde,
         enfantsZeroQuatorze:mineur,
         possedeOrdi:ordi,
         ventilateurBrasseur:ventilateurBrasseur
       
         
        })
        ; 
      })
     
  
    }
    realm.close()
    setChargement(false)
    navigation.navigate('Accès aux services sociaux de base')}}>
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
  }
});

//make this component available to the app
export default Section6_2;
