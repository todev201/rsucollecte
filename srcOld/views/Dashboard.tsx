//import liraries
import React, { useEffect, useState } from 'react';
import {View, Text, StyleSheet, Button, TouchableOpacity, Image, ScrollView, Alert, ActivityIndicator, TextInput} from 'react-native';
import CountDown from 'react-native-countdown-component';
import { fonts } from '../fonts';
import { LOGO } from '../images';
import { BF } from '../images';

import enqueteur from './todo/enqueteurs';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer'
import useAuth from '../utilities/hook/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AXIOS_INSTANCE from '../api/Instance';
import AntDesign from 'react-native-vector-icons/AntDesign';


// create a component
const HomeView = ({navigation}) => {
  const auth=useAuth()
  const [loadIng, setLoadIng] = useState<boolean>(false);
  const [loadIng2, setLoadIng2] = useState<boolean>(false);
  const [loadIng3, setLoadIng3] = useState<boolean>(false);

const [login,setLogin]=useState<boolean>(false)

const[lock,setLock]=useState(false)
const[eye,setEye]=useState(true)
const[show,setShow]=useState(true)
interface Account {
  username: string;
  password: string;
}
const [formAuth, setFormAuth] = useState<Account>({
  username: '',
  password: '',
});


const onChangeText = (value: string, name: string) => {
  setFormAuth({
    ...formAuth,
    [name]: value,
  });
};


const onSubmit=()=>{

}

  const notExistInSqlLite =async (enqueteur:any)=>{

    let realm = new Realm({path: 'rsucollecte.realm'})
   // console.log("Localités venues du server : ",enqueteur["localites"])
   let loc=enqueteur["localites"]
   let codeLocExistantes:any=[]
   let locExistantes=realm.objects("localites")

   for (let index = 0; index < locExistantes.length; index++) {

    codeLocExistantes.push(locExistantes[index].codeLocalite);
    
   }
   console.log("Code des localités existantes  ",codeLocExistantes)

   var newLoc = loc.filter(function (el:any) {
    return codeLocExistantes.includes(el.codeLocalite)==false
          
  });

  

   if(newLoc.length>0){
    console.log("Les nouvelles localités==> ",newLoc)
    let men:any=[];
   for (let index = 0; index < newLoc.length; index++) {
     for (let index2 = 0; index2 < newLoc[index]["menagePreidentifies"].length; index2++) {
       men.push(newLoc[index]["menagePreidentifies"][index2])
       
     }
 
   }
 
  console.log("New men de la new loc=====>",men)
   for (let index = 0; index < men.length; index++) {
      
    if(men[index].surnomRepondant!==null){
      realm.write(()=>{
        realm.create('menagePreIdentifies', {
    
          code:men[index].code,
          nomRepondant:men[index].nomRepondant,
          surnomRepondant:men[index].surnomRepondant,
          telRepondant:men[index].telRepondant,
          numeroCoupon:"0",
          prenomRepondant:men[index].prenomRepondant,
          codeLocalite:men[index].codeLocalite,
          tailleMenage:men[index].tailleMenage,
          nomRepresentantConcession:men[index].nomRepresentantConcession,
          prenomRepresentantConcession:men[index].prenomRepresentantConcession,
          numeroConcession:men[index].numeroConcession,
          numeroMenage:men[index].numeroMenage
         
        })
        ;   
      })
     }
     else{
      realm.write(()=>{
        realm.create('menagePreIdentifies', {
    
          code:men[index].code,
          nomRepondant:men[index].nomRepondant,
          surnomRepondant:"",
          telRepondant:men[index].telRepondant,
          numeroCoupon:"0",
          prenomRepondant:men[index].prenomRepondant,
          codeLocalite:men[index].codeLocalite,
          tailleMenage:men[index].tailleMenage,
          nomRepresentantConcession:men[index].nomRepresentantConcession,
          prenomRepresentantConcession:men[index].prenomRepresentantConcession,
          numeroConcession:men[index].numeroConcession,
          numeroMenage:men[index].numeroMenage
 
 
        
         
        })
        ;   
      })
     }
       
   }
  for (let index = 0; index < newLoc.length; index++) {
  
        
   realm.write(()=>{
     realm.create('localites', {
    
      codeLocalite:newLoc[index].codeLocalite,
      nomRegion:newLoc[index].nomRegion,
      nomProvince:newLoc[index].nomProvince,
      codeRegion:newLoc[index].codeRegion,
      codeProvince:newLoc[index].codeProvince,
      codeCommune:newLoc[index].codeCommune,
      nomCommune:newLoc[index].nomCommune,

      libelleLocalite:newLoc[index].libelleLocalite,
      zd:newLoc[index].zd,
      milieuResidence:"Urbain",
      qouta:0  
    
 
 
 
      
     })
     ;
 
   })
  }
 Alert.alert("Chargement de nouvelles localités","Nouvelles localités chargées avec succès")
 setFormAuth({
  username: '',
  password: '',
})
   }else{
    //console.log("Code des localités existantes  ",codeLocExistantes)
    Alert.alert("Chargement de nouvelles localités","Nouvelles localités non trouvées")
    setFormAuth({
      username: '',
      password: '',
    })
   }
 



   //==============================================//

   var locOld = loc.filter(function (el:any) {
    return codeLocExistantes.includes(el.codeLocalite)==true
          
  });

   if(locOld.length>0){
    console.log("Les anciennes localités==> ",locOld)
    let men:any=[];
    let codeMenExistant:any=[]
   for (let index = 0; index < locOld.length; index++) {
     for (let index2 = 0; index2 < locOld[index]["menagePreidentifies"].length; index2++) {
       men.push(locOld[index]["menagePreidentifies"][index2])
       
     }
 
   }

   let menExistants:any=realm.objects("menagePreIdentifies")
    for (let index = 0; index < menExistants.length; index++) {
      codeMenExistant.push(menExistants[index].code);

      
    }
    var newMen= men.filter(function (el:any) {
      return codeMenExistant.includes(el.code)==false
            
    });

   if(newMen.length>0){
    for (let index = 0; index < newMen.length; index++) {
      if(newMen[index].surnomRepondant!==null){
        realm.write(()=>{
          realm.create('menagePreIdentifies', {
      
            code:newMen[index].code,
            nomRepondant:newMen[index].nomRepondant,
            surnomRepondant:newMen[index].surnomRepondant,
            telRepondant:newMen[index].telRepondant,
            numeroCoupon:"0",
            prenomRepondant:newMen[index].prenomRepondant,
            codeLocalite:newMen[index].codeLocalite,
            tailleMenage:newMen[index].tailleMenage,
            nomRepresentantConcession:newMen[index].nomRepresentantConcession,
            prenomRepresentantConcession:newMen[index].prenomRepresentantConcession,
            numeroConcession:newMen[index].numeroConcession,
            numeroMenage:newMen[index].numeroMenage
           
          })
          ;   
        })
       }
       else{
        realm.write(()=>{
          realm.create('menagePreIdentifies', {
      
            code:newMen[index].code,
            nomRepondant:newMen[index].nomRepondant,
            surnomRepondant:"",
            telRepondant:newMen[index].telRepondant,
            numeroCoupon:"0",
            prenomRepondant:newMen[index].prenomRepondant,
            codeLocalite:newMen[index].codeLocalite,
            tailleMenage:newMen[index].tailleMenage,
            nomRepresentantConcession:newMen[index].nomRepresentantConcession,
            prenomRepresentantConcession:newMen[index].prenomRepresentantConcession,
            numeroConcession:newMen[index].numeroConcession,
            numeroMenage:newMen[index].numeroMenage
   
   
          
           
          })
          ;   
        })
       }
          
      }
      Alert.alert("Chargement de nouveaux ménages","Nouveaux ménages chargés avec succès")
      setFormAuth({
        username: '',
        password: '',
      })
   }

  else{
    Alert.alert("Echec de chargement","Nouveaux ménages non trouvés")
    setFormAuth({
      username: '',
      password: '',
    })
  }
  
  
   }else{
    //console.log("Code des localités existantes  ",codeLocExistantes)
    console.log("Nouveaux ménages non trouvés")

   }


   //===============================================//
  
  //console.log("Données enregistreé")
 
   realm.close()
 
   //checkInSqlLite()
   
  }
  const  loadFromSql=async ()=>{

   let realm = new Realm({path: 'rsucollecte.realm'})
   
   let loc:any=[];
   let men:any=[];
  
        const password=await AsyncStorage.getItem('password')
        const username:any=await AsyncStorage.getItem('username')
        const prenomEnqueteur:any =await AsyncStorage.getItem("prenomEnqueteur")


      // const username="test1"
   
        
 
      
 
  
  

  
  

  
     
       

        loc=realm.objects("localites")

       let loc2=[]

        men=realm.objects("menagePreIdentifies")
    
       
        for (let index = 0; index < loc.length; index++) {
          loc2.push(JSON.parse(JSON.stringify(loc[index]))) 
        }
    let men2=[]
    for (let index = 0; index < men.length; index++) {
      men2.push(JSON.parse(JSON.stringify(men[index]))) 
    }


        for (let index = 0; index < loc2.length; index++) {
          var newMen = men2.filter(function (el:any) {
            return el.codeLocalite == loc[index].codeLocalite
                  
          })
          loc2[index]["menagePreIdentifies"]=newMen
          
        }

       
        const enqJson=JSON.stringify({username:username,password:password,prenomEnqueteur:prenomEnqueteur})
        const newEnqJson =  JSON.parse(enqJson)
        newEnqJson.localites=loc2    
       // console.log("enqueteur courant ##############",newEnqJson)
       
          auth?.enqueteurCourantEdit(newEnqJson)
          console.log("enqueteur courant context ##############", newEnqJson)

      

      
        
         //  auth?.enqueteurCourantEdit(newEnqJson)
          // console.log("enqueteur courant context ##############", auth?.enqueteurCourant)
   
       realm.close()

 
  }


  const callServer = async(user:string)=>{
    const code:any=await AsyncStorage.getItem('username')
    //Alert.alert(code.toString(),user)
    if(user==code){
      let response2:any
     
        setLoadIng3(true)
        
       const password=formAuth.password
       const username=formAuth.username
        let token:any=""
        

        const response = await  AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'api/authenticate', JSON.stringify(
          {
            "password": "DKDV7mVAQk+--n&",
            "rememberMe": true,
            "username": "collecte"
          })).catch((error)=>{
          console.log("error===>",error)
          if (error.response){
            const splitError = error.response.data.detail.split("#");
            if (splitError[0] === "SIG") {
                Alert.alert("Problème de connexion", splitError[1]);
            } else {
                Alert.alert("Echec", "Echec de connexion au serveur");
            }
          }
          else{
            Alert.alert("Echec","Erreur inattendue!")
          }
          
       setLoadIng3(false)
      });
      //console.log("response",response)
      if(response){
      if(response.status==200){
        
         token =response.data.id_token
       
         AXIOS_INSTANCE.defaults.headers.common.Authorization = "Bearer "+token;
         response2 =  await AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'services/ciblagegeo/api/charger-donnees-enqueteur-urbain', JSON.stringify(
         { login:username,
           password:password
         
      })).catch((error)=>{
       setLoadIng3(false)
       console.log(error)
       if (error.response){
        const splitError = error.response.data.detail.split("#");
        if (splitError[0] === "SIG") {
            Alert.alert("Problème de connexion", splitError[1]);
        } else {
            Alert.alert("Echec", "Echec de connexion au serveur");
        }
      }
      else{
        Alert.alert("Echec","Erreur inattendue!")
      }      });
      }else{
       setLoadIng3(false)
       
      }
  
      if(response2){
        if(response2.status==200){
          setLogin(false)
          setLoadIng3(false)
        
            notExistInSqlLite(response2.data)
            loadFromSql()
  
  
         }
         else{
          setLoadIng3(false)
           Alert.alert("Identifiants non valides")
         }
      } else{
        setLoadIng3(false)
         Alert.alert("Echec de connexion au serveur")
       }
    }
      else{
        setLoadIng3(false)
        Alert.alert("Echec de connexion au serveur")
      }
     

    }
    else{
      Alert.alert("Echec","Vous n'etes pas autorisés à effectuer cette operation")
  
    }
    
     
    
  
  }
  



  useEffect(() => {
    navigation.setOptions({headerRight: () => (
      <Button
        onPress={() =>   auth?.logout()}
        title="DECONNEXION"
        color="red"
      />
    )})
    
     // console.log("Codes des menages enquetés",auth?.menageEnquete);
      
  
  }, [loadIng,loadIng2]);

  /*useEffect(()=>{
    setTimeout(()=>{
     auth?.enqueteurCourantEdit(enqueteur)
    
    },10000)
  },[])*/




  return (
    <ScrollView>
       <View style={styles.container}>
       <View style={{alignItems:'center'}}>

<Image  style={styles.image}
        source={LOGO}/>
</View>


{/*<CountDown
    until={10}
    
    style={{shadowColor:'blue'}}
    onFinish={() => {setLoadIng(true)
                  setLoadIng2(true)}
                }
   
    size={30}
  />*/}

{
  loadIng2? (null):(<View style={{alignItems:'center'}}>
    <CountdownCircleTimer
    
    isPlaying
    duration={5}
    colors={['#004777', '#F7B801', '#A30000', '#A30000']}
    colorsTime={[7, 5, 2, 0]}
    onComplete={() => {setLoadIng(true)
      setLoadIng2(true)}
    }
  >
    {({ remainingTime }) => <Text style={{color:'black'}}>{remainingTime}</Text>}
  </CountdownCircleTimer>
 
  <Text style={{fontSize:30,fontStyle:'italic',fontFamily:fonts.Bold,marginBottom:2,marginTop:15,color:'black',textAlign:'center'}}>Bienvenue sur l'application de collecte (v2.0) du ST/RSU</Text>
  <Text style={{fontSize:30,textAlign:'center'
    ,fontFamily:fonts.Light,marginBottom:10,color:'black'}}>Vous pourrez commencer à la fin du compte à rebours</Text></View>)
}
      

{loadIng? (<View style={{alignItems:'center'}}>

  
            <View style={styles.view}>
            <TouchableOpacity
              onPress={() => {
                auth?.editionEdit("Non")
                navigation.navigate('Localités')}}>
              <Text style={styles.text}>NOUVELLE COLLECTE</Text>
             </TouchableOpacity>
            </View>
  <View style={styles.view}>

  <TouchableOpacity



onPress={() => {
  auth?.editionEdit("Oui")
  navigation.navigate('Edition')
}
 }>
 <Text style={styles.text} >EDITION</Text>
</TouchableOpacity>
  </View>

<View style={styles.view}>
  <TouchableOpacity



onPress={() =>{ 
  auth?.editionEdit("Oui")
  navigation.navigate('Ménages envoyés')}}>
 <Text style={styles.text}>MÉNAGES ENVOYÉS</Text>
</TouchableOpacity></View>
{loadIng3? (<ActivityIndicator color={'red'} size={30}/>):(null)}
<View style={styles.view}>
  <TouchableOpacity



onPress={()=>{
  setLogin(true)
}}>
 <Text style={styles.text}>RECHARGER DE NOUVELLES DONNÉES</Text>
</TouchableOpacity></View>

{login? (<View style={{width:'50%'}}>

  <TextInput
      autoCapitalize = {"none"}
        style={styles.input}
        keyboardType="email-address"
        placeholder="  nom d'utlisateur"
        placeholderTextColor="#000" 
        onChangeText={text => onChangeText(text.toLowerCase().replace(/\s/g, ''), 'username')}
        value={formAuth?.username}
        autoCorrect={false}
      
      />
      <View style={{flexDirection:'row'}}>
      <TextInput
        style={{width:'100%', borderWidth: 1,
        borderColor: '#4169e1',
        marginBottom: 10,
        color:'black',
        height:40,
        borderRadius:6}}
        keyboardType='numeric'
        placeholder="  Mot de passe"
        placeholderTextColor="#000" 
        autoCapitalize = {"none"}
        secureTextEntry={show}
        onChangeText={text => onChangeText(text, 'password')}
        value={formAuth?.password}
        autoCorrect={false}
        
      />
      <View style={{alignItems:'flex-end'}}>
        {eye?( <TouchableOpacity style={{paddingTop:5}}
        
        onPress={()=>{
          //Alert.alert("Implementation en cours")
          setLock(true)
          setEye(false)
          setShow(false)
        }}>
          <AntDesign style={{paddingLeft:2}} color="black" name="eye" size={20} />
         </TouchableOpacity>):(null)}
       
         {lock?( <TouchableOpacity style={{paddingTop:5}}
        
        onPress={()=>{
          setShow(true)
          setEye(true)
          setLock(false)
          //Alert.alert("Implementation en cours")
        }}>
          <AntDesign style={{paddingLeft:2}} color="black" name="lock" size={20} />
         </TouchableOpacity>):(null)
        }
      </View>
      </View>
      { /*<TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.visibilityBtn}
                  onPress={()=>setIsPasswordSecure(false)}>
                  <Image
                    source={
                      !isPasswordSecure
                        ? HIDDEN
                        : EYE
                    }
                    style={styles.btnImage}
                  />
                  </TouchableOpacity>*/}
      <TouchableOpacity
       onPress={()=>{
        callServer(formAuth.username)
       }}
       style={(!formAuth.username || !formAuth.password || formAuth.username.length<4 || formAuth.password.length<4)?styles.btn2:styles.btn}
      
       disabled={!formAuth.username || !formAuth.password || formAuth.username.length<4 || formAuth.password.length<4}
      >
       <Text style={styles.txtInput}>Lancer le chargement</Text>
      </TouchableOpacity>

      <TouchableOpacity
       onPress={()=>{
        setLogin(false)
       }}
       style={styles.btn2}
      
      >
       <Text style={styles.txtInput}>Annuler</Text>
      </TouchableOpacity>


</View>):null}
{/*<View style={styles.view2}>
            <TouchableOpacity
              onPress={() =>{ 
                auth?.logout()
               
              }}>
              <Text style={styles.text}>DECONNEXION</Text>
             </TouchableOpacity>
            </View>*/}


</View>):(null)}


     
    </View>
    </ScrollView>
   
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
  image:{
  
    resizeMode : 'contain',
    width: 140,
     height: 140,
     borderRadius: 140 / 2,
     overflow: "hidden",
     borderWidth: 3,
     borderColor: "#4169e1",
     marginBottom:20,
     marginTop:30,
    
     
 },
 text:{
  color:'white',
  textAlign:'center',
  paddingTop:14,
  fontFamily:fonts.Bold,
  fontSize:17,},
view:{
  
  borderWidth:2,
  
  borderColor:'#4169e1',
  marginBottom:20,
  width:'80%',
  borderRadius:5,
  marginTop:40,
  height:60,
 margin:50,
  backgroundColor:'#4169e1'
  
},
view2:{
  
  borderWidth:2,
  
  borderColor:'white',
  marginBottom:20,
  width:'80%',
  borderRadius:5,
  marginTop:40,
  height:60,
 margin:50,
  backgroundColor:'red'
  
},
btn:{
  backgroundColor:'#4169e1',
 width:'80%',
  height:40,
  borderRadius:6,
  margin:20
},
btn2:{
  backgroundColor:'#b22222',
  width:'80%',
  height:40,
  borderRadius:6,
  margin:20
},
input: {
  borderWidth: 1,
  borderColor: '#4169e1',
  marginBottom: 10,
  color:'black',
  height:40,
  borderRadius:6
},
txtInput:{textAlign:'center'
,color:'white',
justifyContent:'center',
paddingTop:7,
fontSize:20
},
});

//make this component available to the app
export default HomeView;
