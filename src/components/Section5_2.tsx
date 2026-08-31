//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert, Button, ActivityIndicator } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Input } from 'react-native-elements';
import { SelectList } from 'react-native-dropdown-select-list';
import { RadioButton } from 'react-native-paper';// create a component
import { fonts } from '../fonts';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import Dialog from "react-native-dialog";
import { getRealmKey2 } from '../utilities/utilities';
import { useInactivity } from '../../Session';


// create a component

Icon.loadFont();
const Section5_2 = ({navigation}) => {
  const auth=useAuth()
      const resetTimer = useInactivity();

  const [affAutre, setAffAutre] = useState(false)
  const [checked, setChecked] = useState('');
  const [aide, setAide]=useState(false)
  const[confirm,setConfirm]=useState(false)

  const [possedeAnimaux, setPossedeAnimaux] = useState('');
  const [nbAnimaux, setNbAnimaux] = useState('0');
  const [camelins, setCamelins] = useState('');
  const [bovins, setBovins] = useState('');
  const [asins, setAsins] = useState('');

  const [vache, setVache] = useState('');
  const [mouton, setMouton] = useState('');

  const [chargement, setChargement] = useState(false);



  const [caprins, setCaprins] = useState('');
  const [ovins, setOvins] = useState('');
  const [equins, setEquins] = useState('');
  const [porcins, setPorcins] = useState('');
  const [volailles, setVolailles] = useState('');
  const [autres, setAutres] = useState('');


  const getData=async ()=>{
    const key:any=await getRealmKey2()
      let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section5_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 if (exist.length>0) {
  // console.log("Section5_2 <=====>",exist[0])
   if( Number(exist[0].nbAnimaux)>0 || exist[0].possedeAnimaux=="1#Oui" ){
     setChecked('first')
     setAutres(exist[0].autres)
     setBovins(exist[0].bovins)
     setMouton(exist[0].mouton)
     setVache(exist[0].vache)
     setPossedeAnimaux("1#Oui")
     setCamelins(exist[0].camelins)
     setAsins(exist[0].asins)
     setCaprins(exist[0].caprins)
     setEquins(exist[0].equins)
     setNbAnimaux(exist[0].nbAnimaux)
     setOvins(exist[0].ovins)
     setPorcins(exist[0].porcins)
     setVolailles(exist[0].volailles)
   }
   else if(exist[0].possedeAnimaux=="2#Non" || Number(exist[0].nbAnimaux)==0){
     setChecked('second')
     setPossedeAnimaux('2#Non')
   }
   else{
    setChecked('')
     setPossedeAnimaux('')
   }
 }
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

},[])

  /*useEffect(()=>{
   console.log("nombre animaux :",nbAnimaux)
  },[ camelins,bovins,caprins,ovins,equins,porcins,volailles,autres,nbAnimaux
  ])*/
    return (
      <ScrollView>

<View style={styles.container}>

<View style={{flexDirection:'row',width:'90%',paddingTop:20}}>
    <Text style={styles.tText} ><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S5Q8. </Text>
    Votre ménage possède-t-il des animaux ou de la volaille ? </Text>


</View>
<View style={{flexDirection:'row',borderBottomColor:'white',borderBottomWidth:1,width:'90%',marginTop:20,paddingRight:25}}>
<Text style={{fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Oui</Text>
      <RadioButton
        value="first"
        status={ checked === 'first' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPossedeAnimaux('1#Oui')
          setChecked('first')
         
        }}
      />

      <Text style={{paddingLeft:20,fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Non</Text>
      <RadioButton
        value="second"
        
        status={ checked === 'second' ? 'checked' : 'unchecked' }
        onPress={() => {
          setPossedeAnimaux('2#Non')
          setChecked('second')
         
          setAutres("")
          setBovins("")
          setMouton("")
          setVache("")
          setCamelins("")
          setCaprins("")
          setEquins("")
          setAsins("")
          setNbAnimaux("")
          setOvins("")
          setPorcins("")
          setVolailles("")
        
        }}
      />

</View>




  
 {checked=='first' ? (<View style={{width:'90%',paddingTop:11}} >
 
   
   

 <Text  style={( camelins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
    <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>01. </Text>Nombre de camelins *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={camelins}

  onChangeText={(value)=>{
    resetTimer()
    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setCamelins("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setCamelins("")
      }
      else{
        setCamelins(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }
  
  }}
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text   style={( bovins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>02. </Text>Nombre de bovins(bœuf) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={bovins}

  onChangeText={(value)=>{
    resetTimer()
  setBovins(value)
  if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
    customAlert("Invalide","Ce nombre n'est pas valide")
    setBovins("")  
    setVache("") }
    else if( value.length>0 && value.includes(".")){
      customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
      setBovins("")
      
    }

    else if(value.length>0 && ((Number(vache) + Number(value))<Number(vache))){
      customAlert("Incoherence","Le nombre de vaches ne peut pas depassé le nombre de bovins !")
      setBovins("")
    }
    else if(value.length>0 && Number(value)<=0){
      setVache("")
    
    }

    else if(value.length>0 && Number(value)==0){
      setVache("")
      setBovins("0")
    
    }

    else if(value.length>0 && Number(value)>=0){
      setBovins(value)
      if(Number(value)>200){
        setConfirm(true)
      }
    }
   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
  {(Number(bovins)>0)?(<View><Text   style={( vache.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
  <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>03. </Text>dont combien de vaches *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={vache}

  onChangeText={(value)=>{
    resetTimer()

    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setVache("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setVache("") 
      }
      else{
        if(value.length>0 && (Number(value)>Number(bovins))){
          customAlert("Incoherence","Le nombre de vaches ne peut pas depassé le nombre de bovins !")
          setVache("")
        }else{
          setVache(value)
        }
        if(Number(value)>200){
          setConfirm(true)
        }
      }
   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /></View>):(null)}
     <Text  style={( caprins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>04. </Text>Nombre de caprins(Chèvres...) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={caprins}

    onChangeText={(value)=>{
      resetTimer()
      if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
        customAlert("Invalide","Ce nombre n'est pas valide")
        setCaprins("")   }
        else if(value.includes(".")){
          customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
          setCaprins("")
        }
        else{
          setCaprins(value)
          if(Number(value)>200){
            setConfirm(true)
          }
        }

    
    }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text   style={( ovins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>05. </Text>Nombre d'ovins(Moutons...) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={ovins}
  onChangeText={(value)=>{
    resetTimer()

    setOvins(value)
    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setOvins("")  
      setMouton("") }
      else if( value.length>0 && value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setOvins("")
        
      }
  
      else if(value.length>0 && ((Number(mouton) + Number(value))<Number(mouton))){
        customAlert("Incoherence","Le nombre de moutons ne peut pas depassé le nombre d'ovins !")
        setOvins("")
      }
      else if(value.length>0 && Number(value)<=0){
        setMouton("")
      
      }
  
      else if(value.length>0 && Number(value)==0){
        setMouton("")
        setOvins("0")
      
      }
  
      else if(value.length>0 && Number(value)>=0){
        setOvins(value)
        if(Number(value)>200){
          setConfirm(true)
        }
      }
     
   /* if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setOvins("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setOvins("")
      }
      else   if(value.length>0 && ((Number(mouton) + Number(value))<Number(mouton))){
        customAlert("Incoherence","Le nombre de brebis ne peut pas depassé le nombre d'ovins !")
        setOvins("")
      }
      else if(Number(value)<=0){
        setMouton("")
      }
      else{
        setOvins(value)
        if(Number(value)>200){
          setConfirm(true)
        }
      }*/
   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
   {(Number(ovins)>0)?(<View><Text   style={( mouton.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
   <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>06. </Text> dont combien de brebis *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={mouton}

  onChangeText={(value)=>{
    resetTimer()

    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setMouton("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setMouton("")
      }
      else{
        if(value.length>0 && (Number(value)>Number(ovins))){
          customAlert("Incoherence","Le nombre de brebis ne peut pas depassé le nombre d'ovins !")
          setMouton("")
        }else{
          setMouton(value)
        }
        if(Number(value)>200){
          setConfirm(true)
        }
      }

  
    
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  /></View>):(null)}
     <Text   style={( equins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>07. </Text>Nombre de equins(cheval) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={equins}
  onChangeText={(value)=>{
    resetTimer()

    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setEquins("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setEquins("")
      }
      else{
        setEquins(value)
        if(Number(value)>10){
          setConfirm(true)
        }
      }
   
  }}
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text   style={( asins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>08. </Text>Nombre de asins(âne) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={asins}
  onChangeText={(value)=>{
    resetTimer()

    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setAsins("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setAsins("")
      }
      else{
        setAsins(value)
        if(Number(value)>15){
          setConfirm(true)
        }
      }

  
  }}
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />

<Text   style={( porcins.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>09. </Text>Nombre de porcins(porc) *</Text>
         <TextInput 
         keyboardType='numeric'
  placeholder='' 
  value={porcins}
  onChangeText={(value)=>{
    resetTimer()
    if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
      customAlert("Invalide","Ce nombre n'est pas valide")
      setPorcins("")   }
      else if(value.includes(".")){
        customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
        setPorcins("")
      }
      else{
        setPorcins(value)
        if(Number(value)>100){
          setConfirm(true)
        }
      }
   
  }}
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text   style={( volailles.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>10. </Text>Nombre de volaille(poule, canards...) *</Text>
         <TextInput 
         keyboardType='numeric'
         value={volailles}
         onChangeText={(value)=>{
          resetTimer()
          if(value.length>0 && value!=='0' && value!=="00" && ! Number(value)){
            customAlert("Invalide","Ce nombre n'est pas valide")
            setVolailles("")   }
            else if(value.includes(".")){
              customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
              setVolailles("") 
            }
            else{
              setVolailles(value)
              if(Number(value)>500){
                setConfirm(true)
              }

            }


         
        }}
  placeholder='' 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
     <Text  style={( autres.length==0)?[styles.tText,{color:'red'}]:styles.tText}>
     <Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>11. </Text >Nombre cumulé des autres non cités (sauf les animaux de compagnie)  *</Text>
         <TextInput 
         keyboardType='numeric'

         value={autres}

         onChangeText={(value)=>{
          resetTimer()

          if((value.length>0 && value!=='0' && value!=="00" && ! Number(value))||Number(value)<0){
            customAlert("Invalide","Ce nombre n'est pas valide")
            setAutres("")   }
            else if(value.includes(".")){
              customAlert("Erreur","Les chiffres à virgule sont pas acceptés")
              setAutres("")
            }
            else{
              setAutres(value)
              if(Number(value)>500){
                setConfirm(true)
              }
            }
         
        }}
 
  
  placeholderTextColor={'black'}
  style={styles.tInput}
  
  />
      <Text style={styles.tText}>Nombre d’animaux possédés par votre ménage *</Text>

   <TextInput 
    value={(Number(camelins)+Number(bovins)+Number(caprins)+Number(asins) +Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString()}
    editable={false}
    onChangeText={()=>{
      setNbAnimaux((Number(camelins)+Number(bovins)+Number(asins) +Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString())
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
     
    
 </View>
   
 ):null
      }





  

  
  
  

<View style={{flexDirection:'row',alignItems:'center',marginTop:30}}>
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
   exist=realm.objects("section5_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("nb animaux  local",Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres))
    
    //console.log("section5_2 superficie nombre animaux possedee",exist[0].nbAnimaux)
    
    realm.write(() => {

      exist[0].possedeAnimaux=possedeAnimaux,
      exist[0].nbAnimaux=(Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
      exist[0].camelins=camelins,
      exist[0].bovins=bovins,
      exist[0].caprins=caprins,
      exist[0].ovins=ovins,
      exist[0].asins=asins,
      exist[0].porcins=porcins,
      exist[0].equins=equins,
      exist[0].volailles=volailles,
      exist[0].autres=autres,
      exist[0].mouton=mouton,
      exist[0].vache=vache
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_2', {
        numeroMenage:auth?.menageCourant.code,
        possedeAnimaux:possedeAnimaux,
        nbAnimaux:(Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
        camelins:camelins,
        bovins:bovins,
        caprins:caprins,
        ovins:ovins,
        asins:asins,
        porcins:porcins,
        equins:equins,
        volailles:volailles,
        autres:autres,
        mouton:mouton,
        vache:vache
  
       
      })
      ; 
    })
  

  }
  realm.close()
  navigation.navigate("Moyen d'existence (1/2)")}}>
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
   exist=realm.objects("section5_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    console.log("nb animaux  local",Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres))
    
    console.log("section5_2 superficie nombre animaux possedee",exist[0].nbAnimaux)
  
    realm.write(() => {

      exist[0].possedeAnimaux=possedeAnimaux,
      exist[0].nbAnimaux=(Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
      exist[0].camelins=camelins,
      exist[0].bovins=bovins,
      exist[0].caprins=caprins,
      exist[0].ovins=ovins,
      exist[0].porcins=porcins,
      exist[0].equins=equins,
      exist[0].volailles=volailles,
      exist[0].autres=autres
 
     
    }

      
 
 )

  customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_2', {
        numeroMenage:auth?.menageCourant.code,
        possedeAnimaux:possedeAnimaux,
        nbAnimaux:(Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
        camelins:camelins,
        bovins:bovins,
        caprins:caprins,
        ovins:ovins,
        porcins:porcins,
        equins:equins,
        volailles:volailles,
        autres:autres
  
       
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
   exist=realm.objects("section5_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
    //console.log("nb animaux  local",Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres))
    
  //  console.log("section5_2 superficie nombre animaux possedee",exist[0].nbAnimaux)
    
    realm.write(() => {

      exist[0].possedeAnimaux=possedeAnimaux,
      exist[0].nbAnimaux=(Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
      exist[0].camelins=camelins,
      exist[0].bovins=bovins,
      exist[0].caprins=caprins,
      exist[0].ovins=ovins,
      exist[0].asins=asins,
      exist[0].porcins=porcins,
      exist[0].equins=equins,
      exist[0].volailles=volailles,
      exist[0].autres=autres,
      exist[0].mouton=mouton,
      exist[0].vache=vache
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_2', {
        numeroMenage:auth?.menageCourant.code,
        possedeAnimaux:possedeAnimaux,
        nbAnimaux:(Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
        camelins:camelins,
        bovins:bovins,
        caprins:caprins,
        ovins:ovins,
        asins:asins,
        porcins:porcins,
        equins:equins,
        volailles:volailles,
        autres:autres,
        mouton:mouton,
        vache:vache
  
       
      })
      ; 
    })
    realm.close()

  }
//console.log("possede animaux ", possedeAnimaux)


customAlert("Sauvegarde effectuée")

  //navigation.navigate("Possession de bien par le ménage (1/2)")
  
  }}>
<AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>




<TouchableOpacity
style={(checked.length==0||possedeAnimaux=="1#Oui" && (camelins.length==0 || bovins.length==0 || caprins.length==0 || ovins.length==0 || equins.length==0 || porcins.length==0 || volailles.length==0 || autres.length==0)||  
possedeAnimaux=="1#Oui" && 
        ((Number(camelins)+Number(asins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres))==0))?{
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
disabled={(checked.length==0||
  possedeAnimaux=="1#Oui" &&
 (camelins.length==0 ||
   bovins.length==0 ||
    caprins.length==0 ||
     ovins.length==0 ||
      equins.length==0 ||
       porcins.length==0 || 
       volailles.length==0 ||
        autres.length==0))||
        possedeAnimaux=="1#Oui" && 
        ((Number(camelins)+Number(asins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres))==0)
      }

onPress={async ()=>{

  setChargement(true)
 // console.log("possede animaux 3 ", possedeAnimaux)

 const key:any=await getRealmKey2()
  let exist:any=[]
  let realm = new Realm({path: 'rsucollecte.realm',encryptionKey: new Uint8Array(key)})
   exist=realm.objects("section5_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
 
  if(exist.length>0){
    
    
   // console.log("nb animaux  local",Number(camelins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres))
    
   // console.log("section5_2 superficie nombre animaux possedee",exist[0].nbAnimaux)
    
    realm.write(() => {

      exist[0].possedeAnimaux=possedeAnimaux,
      exist[0].nbAnimaux=(Number(camelins)+Number(bovins)+Number(asins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
      exist[0].camelins=camelins,
      exist[0].bovins=bovins,
      exist[0].caprins=caprins,
      exist[0].ovins=ovins,
      exist[0].porcins=porcins,
      exist[0].asins=asins,
      exist[0].equins=equins,
      exist[0].volailles=volailles,
      exist[0].autres=autres,
      exist[0].mouton=mouton,
      exist[0].vache=vache
 
     
    }

      
 
 )

  //customAlert("Enregistrement reussi")
  }
  else{
    realm.write(()=>{
      realm.create('section5_2', {
        numeroMenage:auth?.menageCourant.code,
        possedeAnimaux:possedeAnimaux,
        nbAnimaux:(Number(camelins)+Number(asins)+Number(bovins)+Number(caprins)+Number(ovins)+Number(equins)+Number(porcins)+Number(volailles)+Number(autres)).toString(),
        camelins:camelins,
        bovins:bovins,
        caprins:caprins,
        ovins:ovins,
        asins:asins,
        porcins:porcins,
        equins:equins,
        volailles:volailles,
        autres:autres,
        mouton:mouton,
        vache:vache
  
       
      })
      ; 
    })
    realm.close()

  }



setChargement(false)

  navigation.navigate("Possession de bien par le ménage (1/2)")
  }}>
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
  },
});

//make this component available to the app
export default Section5_2;
