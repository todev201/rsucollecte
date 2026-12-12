//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View,Alert, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Button } from 'react-native';
import {customAlert} from './ui/CustomAlert';
import Icon from 'react-native-vector-icons/FontAwesome';
import Geolocation from '@react-native-community/geolocation';
import { fonts } from '../fonts';
import {QUESTIONNAIRE_STYLES} from '../theme/questionnaire';
import SectionIntro from './ui/SectionIntro';
import useAuth from '../utilities/hook/useAuth';

import AntDesign from 'react-native-vector-icons/AntDesign';
import { ActivityIndicator } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getRealmKey2, HOUSEHOLD_LOCAL_STATUSES, HOUSEHOLD_SOURCES } from '../utilities/utilities';
import { useInactivity } from '../../Session';
import { SelectList } from 'react-native-dropdown-select-list';
import {
  buildHouseholdRegistrationNumber,
  isValidGpsCapture,
  selectedCode,
} from '../utilities/householdIdentification';



// create a component

Icon.loadFont();

const householdTypes=[
  {key:'1#Ménage ordinaire',value:'Ménage ordinaire'},
  {key:'2#Ménage collectif',value:'Ménage collectif'},
]

const householdStatuses=[
  {key:'1#Résident',value:'Résident'},
  {key:'2#PDI',value:'PDI'},
  {key:'3#Réfugié',value:'Réfugié'},
]


const Section1 = ({navigation}) => {
      const resetTimer = useInactivity();

  const auth=useAuth()
  const isLocalHousehold = auth?.menageCourant?.source === HOUSEHOLD_SOURCES.LOCAL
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
  const [typeMenage,setTypeMenage]=useState('')
  const [statutMenage,setStatutMenage]=useState('')
  const [numeroConcession,setNumeroConcession]=useState('')
  const [statutHabitationConcession,setStatutHabitationConcession]=useState('')
  const [situationGeographiqueConcession,setSituationGeographiqueConcession]=useState('')
  const [numeroMenageDocumentaire,setNumeroMenageDocumentaire]=useState('')
  const [regionProvenanceMenage,setRegionProvenanceMenage]=useState('')
  const [provinceProvenanceMenage,setProvinceProvenanceMenage]=useState('')
  const [communeProvenanceMenage,setCommuneProvenanceMenage]=useState('')
  const [localiteProvenanceMenage,setLocaliteProvenanceMenage]=useState('')
  const [paysOrigineMenage,setPaysOrigineMenage]=useState('')
  const [numeroEnregistrement,setNumeroEnregistrement]=useState('')
  const [territoires,setTerritoires]=useState<any[]>([])

  const uniqueOptions=(items:any[],code:string,label:string)=>Array.from(
    new Map(items.filter(item=>item[code]).map(item=>[
      String(item[code]),
      {key:`${item[code]}#${item[label]}`,value:String(item[label] || item[code])},
    ])).values(),
  ) as any[]
  const regionOptions=uniqueOptions(territoires,'codeRegion','nomRegion')
  const provinceOptions=uniqueOptions(
    territoires.filter(item=>String(item.codeRegion)===selectedCode(regionProvenanceMenage)),
    'codeProvince','nomProvince',
  )
  const communeOptions=uniqueOptions(
    territoires.filter(item=>String(item.codeProvince)===selectedCode(provinceProvenanceMenage)),
    'codeCommune','nomCommune',
  )
  const localiteOptions=uniqueOptions(
    territoires.filter(item=>String(item.codeCommune)===selectedCode(communeProvenanceMenage)),
    'codeLocalite','libelleLocalite',
  )

  const touchLocalHousehold = (realm:any) => {
    if (!isLocalHousehold) return
    const localHouseholdId = auth?.menageCourant?.code
    const household:any = realm.objectForPrimaryKey('menages', localHouseholdId)
    if (household?.localHouseholdId === localHouseholdId) {
      household.statutLocal = HOUSEHOLD_LOCAL_STATUSES.EN_COURS
      household.dateDerniereModification = new Date().toISOString()
    }
  }


 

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
 const localiteCourante = auth?.localiteCourante || {}
 setZoneDenombrement(
  isLocalHousehold
    ? String(localiteCourante.nomZdc || localiteCourante.numeroZdc || '')
    : (localiteCourante.libelleLocalite || '')
 )
 if(localiteCourante.libelleLocalite){
  setLocalite(
    isLocalHousehold
      ? localiteCourante.libelleLocalite
      : localiteCourante.libelleLocalite.split('_')[0]
  )
 }
},[auth?.localiteCourante, isLocalHousehold])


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
   const localiteCourante = auth?.localiteCourante || {}
   const menageCourant = auth?.menageCourant || {}
   const key= await getRealmKey2()
     let realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)})
  let section1:any= realm.objects("section1").filtered('numeroMenage == $0', auth?.menageCourant.code)
  setTerritoires(Array.from(realm.objects('localites')).map(item=>JSON.parse(JSON.stringify(item))))
  const concession:any = menageCourant.localConcessionId
    ? realm.objectForPrimaryKey('concessions', String(menageCourant.localConcessionId))
    : null
  if (section1.length>0) {
    setQuartier(section1[0].quartier)
    //console.log('Section 1 :::::: ',section1[0])
    setEdit(true)
    
  
    setLatitude(section1[0].latitude)
    setLongitude(section1[0].longitude)
    setPrecision(section1[0].precision)
    setTypeMenage(section1[0].typeMenage || '')
    setStatutMenage(section1[0].statutMenage || '')
    setNumeroConcession(section1[0].numeroConcession || String(menageCourant.numeroConcession || ''))
    setStatutHabitationConcession(section1[0].statutHabitationConcession || concession?.statutHabitation || (isLocalHousehold ? '' : '1#Habité'))
    setSituationGeographiqueConcession(section1[0].situationGeographiqueConcession || concession?.situationGeographique || '')
    setNumeroMenageDocumentaire(section1[0].numeroMenageDocumentaire || String(menageCourant.numeroMenage || ''))
    setRegionProvenanceMenage(section1[0].regionProvenanceMenage || '')
    setProvinceProvenanceMenage(section1[0].provinceProvenanceMenage || '')
    setCommuneProvenanceMenage(section1[0].communeProvenanceMenage || '')
    setLocaliteProvenanceMenage(section1[0].localiteProvenanceMenage || '')
    setPaysOrigineMenage(section1[0].paysOrigineMenage || '')
    setNumeroEnregistrement(section1[0].numeroEnregistrement || menageCourant.numeroEnregistrement || '')
    setLoading(false)
    //console.log("Section 1",section1)
  
} else{
  setNumeroConcession(String(menageCourant.numeroConcession || concession?.numeroConcession || ''))
  setStatutHabitationConcession(concession?.statutHabitation || (isLocalHousehold ? '' : '1#Habité'))
  setSituationGeographiqueConcession(concession?.situationGeographique || '')
  setNumeroMenageDocumentaire(String(menageCourant.numeroMenage || ''))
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
  setCodeRegion(localiteCourante.codeRegion || '')
  setNomRegion(localiteCourante.nomRegion || '')
  setCodeProvince(localiteCourante.codeProvince || '')
  setNomProvince(localiteCourante.nomProvince || '')
  setCodeCommune(localiteCourante.codeCommune || '')
  setNomCommune(localiteCourante.nomCommune || '')
  setNumero(menageCourant.code?.toString() || '')
  setTaille(section1.length > 0 ? section1[0].taille : (menageCourant.tailleMenage?.toString() || ''))
  setResidence(localiteCourante.milieuResidence || '')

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

useEffect(()=>{
  setNumeroEnregistrement(buildHouseholdRegistrationNumber({
    codeRegion,
    codeProvince,
    codeCommune,
    numeroZdc: auth?.localiteCourante?.numeroZdc,
    numeroConcession,
    numeroMenage: numeroMenageDocumentaire,
  }))
},[
  codeRegion,
  codeProvince,
  codeCommune,
  auth?.localiteCourante?.numeroZdc,
  numeroConcession,
  numeroMenageDocumentaire,
])

const persistIdentification = async (goNext:boolean) => {
  const statusCode=selectedCode(statutMenage)
  const provenanceComplete=Boolean(
    regionProvenanceMenage && provinceProvenanceMenage &&
    communeProvenanceMenage && localiteProvenanceMenage,
  )
  if (!numeroConcession || !statutHabitationConcession || !numeroMenageDocumentaire) {
    Alert.alert('Concession requise','Ce ménage doit être associé à une concession habitée avant de poursuivre.')
    return
  }
  if (goNext && !isValidGpsCapture(longitude, latitude, precision)) {
    Alert.alert('Coordonnees GPS requises','Prenez des coordonnées GPS valides avant de passer à la section suivante.')
    return
  }
  if (!typeMenage || !statutMenage) {
    Alert.alert('Informations requises','Renseignez le type et le statut du ménage.')
    return
  }
  if (statusCode==='2' && !provenanceComplete) {
    Alert.alert('Provenance requise','Renseignez toute la provenance du ménage PDI.')
    return
  }
  if (statusCode==='3' && paysOrigineMenage.trim().length<2) {
    Alert.alert('Pays requis',"Renseignez le pays d’origine du ménage réfugié.")
    return
  }
  if (!numeroEnregistrement) {
    Alert.alert('S1Q12 incomplet','Les codes territoriaux et les numéros documentaires doivent être numériques et complets.')
    return
  }

  setChargement(true)
  let realm:any
  try {
    await AsyncStorage.setItem('TAILLE',taille)
    const key:any=await getRealmKey2()
    realm=new Realm({path:'rsucollecte.realm',encryptionKey:new Uint8Array(key)})
    const existing:any=realm.objects('section1').filtered('numeroMenage == $0',auth?.menageCourant.code)
    const cleanedRegion=statusCode==='2'?regionProvenanceMenage:''
    const cleanedProvince=statusCode==='2'?provinceProvenanceMenage:''
    const cleanedCommune=statusCode==='2'?communeProvenanceMenage:''
    const cleanedLocalite=statusCode==='2'?localiteProvenanceMenage:''
    const cleanedCountry=statusCode==='3'?paysOrigineMenage.trim():''
    const values={
      longitude,latitude,precision,codeCommune,codeProvince,codeRegion,
      nomCommune,nomRegion,nomProvince,localite,residence,
      quartier:quartier.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w\s]/gi,'').toUpperCase(),
      zoneDenombrement,taille,typeMenage,statutMenage,
      numeroConcession,statutHabitationConcession,situationGeographiqueConcession,
      numeroMenageDocumentaire,regionProvenanceMenage:cleanedRegion,
      provinceProvenanceMenage:cleanedProvince,communeProvenanceMenage:cleanedCommune,
      localiteProvenanceMenage:cleanedLocalite,paysOrigineMenage:cleanedCountry,
      numeroEnregistrement,
    }
    realm.write(()=>{
      if(existing.length>0){ Object.assign(existing[0],values) }
      else { realm.create('section1',{numeroMenage:auth?.menageCourant.code,...values}) }
      if(isLocalHousehold){
        touchLocalHousehold(realm)
        const household:any=realm.objectForPrimaryKey('menages',auth?.menageCourant.code)
        if(household){
          household.numeroEnregistrement=numeroEnregistrement
          household.dateDerniereModification=new Date().toISOString()
        }
      }
    })

    if(goNext && typeMenage.startsWith('2#')){
      const completed:any=realm.objects('menage_enquete').filtered('code == $0',auth?.menageCourant.code)
      realm.write(()=>{
        if(completed.length===0){realm.create('menage_enquete',{code:auth?.menageCourant.code})}
        if(isLocalHousehold){
          const household:any=realm.objectForPrimaryKey('menages',auth?.menageCourant.code)
          if(household){household.statutLocal=HOUSEHOLD_LOCAL_STATUSES.TERMINE}
        }
      })
      const storedLocalities=await AsyncStorage.getItem('localitesEdition')
      const editableLocalities:string[]=storedLocalities?JSON.parse(storedLocalities):[]
      const currentLocality=String(auth?.localiteCourante?.codeLocalite || '')
      if(currentLocality && !editableLocalities.includes(currentLocality)){
        editableLocalities.push(currentLocality)
        await AsyncStorage.setItem('localitesEdition',JSON.stringify(editableLocalities))
      }
      navigation.navigate('Accueil')
      Alert.alert('Ménage collectif enregistré','La collecte s’arrête sans création de membres.')
      return
    }
    if(goNext){ navigation.navigate('Liste des membres') }
    else { customAlert('Sauvegarde effectuée') }
  } catch(error) {
    console.error('Sauvegarde Section1 impossible',error)
    Alert.alert('Erreur',"L’identification du ménage n’a pas pu être sauvegardée.")
  } finally {
    realm?.close()
    setChargement(false)
  }
}



  

    return (
      <ScrollView>

<View style={styles.container}>
  <SectionIntro title="Identification du ménage" subtitle="Territoire, concession, statut, provenance et coordonnées GPS." icon="idcard" eyebrow="Section 1" />

<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10_1. </Text>N° concession</Text>
<TextInput value={numeroConcession} editable={false} style={styles.tInput} placeholder="Attribué lors de la création" placeholderTextColor="grey" />
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10_1_C. </Text>Statut d’habitation</Text>
<TextInput value={String(statutHabitationConcession).split('#')[1] || statutHabitationConcession} editable={false} style={styles.tInput} placeholder="Non renseigné" placeholderTextColor="grey" />
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10_1_D. </Text>Situation géographique / description</Text>
<TextInput value={situationGeographiqueConcession} editable={false} multiline style={[styles.tInput,{minHeight:70,textAlignVertical:'top'}]} placeholder="Non renseignée" placeholderTextColor="grey" />
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10_1_1. </Text>N° ménage dans la concession</Text>
<TextInput value={numeroMenageDocumentaire} editable={false} style={styles.tInput} placeholder="Attribué lors de la création" placeholderTextColor="grey" />

<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10_1_1_M. </Text>Type de ménage *</Text>
<SelectList
  save={'key'}
  inputStyles={{color:'black'}}
  boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%',marginBottom:12}}
  dropdownTextStyles={{color:'black'}}
  setSelected={(value:string)=>setTypeMenage(value)}
  defaultOption={householdTypes.find(item=>item.key===typeMenage)}
  placeholder={'Sélectionner le type de ménage'}
  data={householdTypes}
/>
<Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q10_1_2_M. </Text>Statut du ménage *</Text>
<SelectList
  save={'key'}
  inputStyles={{color:'black'}}
  boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%',marginBottom:12}}
  dropdownTextStyles={{color:'black'}}
  setSelected={(value:string)=>{
    setStatutMenage(value)
    if(selectedCode(value)==='1'){
      setRegionProvenanceMenage('');setProvinceProvenanceMenage('');setCommuneProvenanceMenage('');setLocaliteProvenanceMenage('');setPaysOrigineMenage('')
    } else if(selectedCode(value)==='2'){
      setPaysOrigineMenage('')
    } else if(selectedCode(value)==='3'){
      setRegionProvenanceMenage('');setProvinceProvenanceMenage('');setCommuneProvenanceMenage('');setLocaliteProvenanceMenage('')
    }
  }}
  defaultOption={householdStatuses.find(item=>item.key===statutMenage)}
  placeholder={'Sélectionner le statut du ménage'}
  data={householdStatuses}
/>

{selectedCode(statutMenage)==='2' && <View style={{width:'100%'}}>
  <Text style={styles.tText}>S1Q10_1_2_M1. Région de provenance *</Text>
  <SelectList save="key" data={regionOptions} setSelected={(value:string)=>{setRegionProvenanceMenage(value);setProvinceProvenanceMenage('');setCommuneProvenanceMenage('');setLocaliteProvenanceMenage('')}} defaultOption={regionOptions.find(item=>item.key===regionProvenanceMenage)} placeholder="Sélectionner la région" inputStyles={{color:'black'}} dropdownTextStyles={{color:'black'}} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%',marginBottom:12}}/>
  <Text style={styles.tText}>S1Q10_1_2_M2. Province de provenance *</Text>
  <SelectList save="key" data={provinceOptions} setSelected={(value:string)=>{setProvinceProvenanceMenage(value);setCommuneProvenanceMenage('');setLocaliteProvenanceMenage('')}} defaultOption={provinceOptions.find(item=>item.key===provinceProvenanceMenage)} placeholder="Sélectionner la province" inputStyles={{color:'black'}} dropdownTextStyles={{color:'black'}} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%',marginBottom:12}}/>
  <Text style={styles.tText}>S1Q10_1_2_M3. Commune de provenance *</Text>
  <SelectList save="key" data={communeOptions} setSelected={(value:string)=>{setCommuneProvenanceMenage(value);setLocaliteProvenanceMenage('')}} defaultOption={communeOptions.find(item=>item.key===communeProvenanceMenage)} placeholder="Sélectionner la commune" inputStyles={{color:'black'}} dropdownTextStyles={{color:'black'}} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%',marginBottom:12}}/>
  <Text style={styles.tText}>S1Q10_1_2_M4. Localité de provenance *</Text>
  <SelectList save="key" data={localiteOptions} setSelected={setLocaliteProvenanceMenage} defaultOption={localiteOptions.find(item=>item.key===localiteProvenanceMenage)} placeholder="Sélectionner la localité" inputStyles={{color:'black'}} dropdownTextStyles={{color:'black'}} boxStyles={{borderColor:'#0000ff',borderWidth:2,width:'90%',marginBottom:12}}/>
</View>}

{selectedCode(statutMenage)==='3' && <View style={{width:'100%'}}>
  <Text style={styles.tText}>Pays d’origine du ménage réfugié *</Text>
  <TextInput value={paysOrigineMenage} onChangeText={setPaysOrigineMenage} placeholder="Pays d’origine" placeholderTextColor="grey" style={styles.tInput}/>
</View>}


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


             
               
            <View>
              <Text style={{color:'black',textAlign:'center',fontSize:20}}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S1Q11. </Text> Coordonnées GPS</Text>
              <View style={{alignItems:'center',marginTop:10,marginBottom:5}}>
              <TouchableOpacity onPress={()=>{
                refreshGps()
              }}>
                  <AntDesign style={{paddingLeft:30}} color="black" name="retweet" size={30} />

              </TouchableOpacity>
              </View>

              {indicator ?(<>
      <ActivityIndicator color='red' size={50}/>
      </>):(null)}
              
                <Text style={styles.tText}>Longitude</Text>

<TextInput 
 value={longitude}
 editable={false}
  placeholder="Longitude" 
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
 editable={false}
  placeholder="Précision" 
  placeholderTextColor={'black'}
  style={[styles.tInput2, {backgroundColor:'gray'}]}
  onChangeText={(value)=>{setPrecision(value)}}
  
  />
            </View>

{!isLocalHousehold && <><Text style={styles.tText}><Text style={{color:'black',fontFamily:fonts.Bold,fontSize:20}}>S8Q3_1. </Text> Taille du ménage (Pré-identifiée) *</Text>

<TextInput 
onChangeText={(value)=>{setTaille(value)}}
value={taille}
  placeholder="Taille du ménage" 
 
  placeholderTextColor={'black'}
  style={[styles.tInput,{backgroundColor:'gray'}]}
  
  /></>}
              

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

    
     onPress={()=>persistIdentification(false)}>
   {/* <Text style={{textAlign:'center',color:'white',fontSize:20}}>
       SECTION SUIVANTE
    </Text>*/}
                  <AntDesign style={{paddingLeft:30}} color="white" name="save" size={30} />

</TouchableOpacity>



<TouchableOpacity
 style={
  (agence=="ISSP" && quartier.length<2) || loading || !isValidGpsCapture(longitude, latitude, precision)? styles.nextPasOk:
 styles.netxOk}
 disabled={(agence=="ISSP" && quartier.length==0) || loading || !isValidGpsCapture(longitude, latitude, precision)}
    
     onPress={()=>persistIdentification(true)}>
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
      ...QUESTIONNAIRE_STYLES.screen,
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6FB',
    ...QUESTIONNAIRE_STYLES.screen,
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
    tInput2:{ borderWidth:2,
      width:'90%',
      marginTop:10,
      borderRadius:5,
      marginBottom:12,
      borderColor:'#0000ff',
   color:'black'},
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
