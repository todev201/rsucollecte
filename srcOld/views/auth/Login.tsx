import React, {useEffect, useState} from 'react';
import {Alert, Image,ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import AXIOS_INSTANCE from '../../api/Instance';
import useAuth from '../../utilities/hook/useAuth';
import { LOGO } from '../../images';//
import { Buffer } from 'buffer'
import { ActivityIndicator } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';



import  Realm from "realm";
import AntDesign from 'react-native-vector-icons/AntDesign';
import { err } from 'react-native-svg/lib/typescript/xml';
const username="ouedraogoaris@gmail.com"
const password="2885351"
let bol =""
// ...

/* Lecture et ecriture des fichier depuis le gestionaire de fichiers de la tablette

import RNFS from 'react-native-fs';
const dataMenage0766646 = { name: 'John', age: 30 };
const path = RNFS.DownloadDirectoryPath + '/dataMenage0766646.json';

 RNFS.writeFile(path, JSON.stringify(dataMenage0766646), 'utf8')
.then(() => console.log('Fichier JSON stocké avec succès !'))
.catch(error => console.log('Erreur lors de l\'écriture du fichier JSON : ', error));



const path = RNFS.DocumentDirectoryPath + '/data.json';

RNFS.readFile(path, 'utf8')
  .then(data => {
    const jsonData = JSON.parse(data);
    console.log('Contenu du fichier JSON : ', jsonData);
  })
  .catch(error => console.log('Erreur lors de la lecture du fichier JSON : ', error));
*/

let authorization = 'Basic ' + new Buffer(username + ':' + password).toString('base64')
interface Account {
  username: string;
  password: string;
}

//const alert = useAlert()
const LoginView = () => {
  let token=""
  const [selected, setSelected] = React.useState([]);
  const auth = useAuth();
  const[lock,setLock]=useState(false)
  const[eye,setEye]=useState(true)
  const[show,setShow]=useState(true)


  const[loadIng,setLoadIng]=useState(false)
  const [formAuth, setFormAuth] = useState<Account>({
    username: '',
    password: '',
  });


  
 

  useEffect( ()=>{
 

    let realm1:any
    let realm2:any
    let realm3:any
    let realm4:any
    let realm5:any
    let realm6:any
    let realm7:any
    let realm8:any
    let realm9:any
    let realm10:any
    let realm11:any
    let realm12:any
    let realmSection8:any
    let realm13:any
    let realm14:any
    let realm15:any
    let realm16:any
    let realm17:any
    let realm18:any
    let realm20:any
   

  realm1 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'enqueteur',
        properties: {
          codeEnqueteur: 'string',
          nomEnqueteur: 'string',
          prenomEnqueteur: 'string',
          codeControleur: 'string',
          nomControleur: 'string',
          prenomControleur: 'string',
          contactControleur: 'string',
         
         
         
        },
      },
      
     
    ],

  });
  realm1.close()

  realm2 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name:'localites',
        properties:{
            codeLocalite: "string",
            nomRegion: "string",
            nomProvince: "string",
            nomCommune: "string",
            codeRegion: "string",
            codeProvince: "string",
            codeCommune: "string",
            libelleLocalite: "string",
            zd: 'bool',
            milieuResidence: "string",
            qouta:'int'
           

        }
      },
      
     
    ],

  });
  realm2.close()

  realm3 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {

        name:'menagePreIdentifies',
        properties:{
          code: "string",
          nomRepondant: "string",
          prenomRepondant: "string",
          surnomRepondant: "string",
          telRepondant: "string",
          numeroCoupon: "string",
          tailleMenage: 'int',
          codeLocalite:'string',
          nomRepresentantConcession:'string',
          prenomRepresentantConcession:'string',
          numeroConcession:'int',
          numeroMenage:'int'


        }
       
      },
      
     
    ],

  });
  realm3.close()


  realm4 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section3_2',
        properties: {
          typeDocIdentite:"string",
          listeDocIdentite:"string",
          listeMaladieChronique:"string",
          referenceDocIdentite:"string",
          etatMatrimonial:"string",
          lienParenteAvecChefMenage:"string",
          repondant:"string",
          statut:"string",
          numeroWuri:"string",
          statutPereBiologique:"string",
          statutMereBiologique:"string",
          numeroOrdreResponsable:"string",
          numeroOrdreMere:"string",
          frequenteAnneeEnCours:"string",
          plusHauteClasseAchevee:"string",
          categorieSocioPro:"string",
          handicap:"string",
          lieuDoc:"string",
          dateDoc:"string",
          maladieChronique:"string",
          numeroMenage:"string",
          photo:'string',
          numeroOrdre:'string',
          terrain:"string",
          lire:"string",
          paysOrigineRefugie:"string",
          travail:"string",
          brancheActivite:"string",
          serviceOuProduitEmployeur:"string",
          justificationActCnib:"string"
          

         
         
         
        },
      },
      
     
    ],
   
  

  });
  realm4.close()



  realm5 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section3_1',
        properties: {
          
          numeroMenage:"string",
          numeroOrdre:"string",
          nom:"string",
          prenom:"string",
          surnom:"string",
          telephone:"string",
          telephoneRessource:"string",
          sexe:"string",
          dateNaissance:"string",
          acteNaissance:"string",
          possedePermis:"string",
          age:"string",
          ageEnMois:"string",
          presence:"string",
          vieContinue:"string",
          intentionRester:"string",
          possedeWuri:"string"
          

         
         
         
        },
      },
      
     
    ],

  });
  realm5.close()



  realm6 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section1',
        properties: {
          
          numeroMenage:"string",
          longitude:"string",
          latitude:"string",
          precision:"string",
          codeCommune:"string",
          codeProvince:"string",
          codeRegion:"string",
          nomCommune:"string",
          nomRegion:"string",
          nomProvince:"string",
          localite:"string",
          residence:"string",
          quartier:"string",
          zoneDenombrement:"string",
          taille:"string"
          

         
         
         
        },
      },
      
     
    ],

  });
  realm6.close()

  realm7 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section2',
        properties: {
          
          numeroMenage:"string",
          codeEnqueteur:"string",
          nomEnqueteur:"string",
          codeControleur:"string",
          contactControleur:"string",
          nomControleur:"string",
          prenomControleur:"string",
          prenomEnqueteur:"string"
          

         
         
         
        },
      },
      
     
    ],

  });
  realm7.close()


  realm8 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section4',
        properties: {
          numeroMenage:"string",
          zoneResidence:"string",
          typeLogementBatimenePrincipal:"string",
          principalSourceEauSaisonSeche:"string",
          principalSourceEauSaisonPluvieuse:"string",
          accessEauPotableSaisonSeche:"string",
          accessEauPotableSaisonPluvieuse:"string",
          ordure:"string",
          natureMurBatimentPrincipal:"string",
          natureToitureBatimentPrincipal:"string",
          natureSol:"string",
          principalModeEclairage:"string",
          typeAisance:"string",
          statutOcupationLogement:"string",
          sourceEnergieCuisine:"string",
          nbPieceLogement:"string"
         
          

         
         
         
        },
      },
      
     
    ],

  });
  realm8.close()


  realm9 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section5_1',
        properties: {
          numeroMenage:"string",
          superficieTerrePossedee:"string",
          superficieExploite:"string",
          superficieVivriere:"string",
          superficieRente:"string",
          nbRepasJour:"string",
          aideRecu:"string",
          origineAide:"string"
          

         
         
         
        },
      },
      
     
    ],

  });
  realm9.close()



  realm10 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section5_2',
        properties: {
          numeroMenage:"string",
          possedeAnimaux:"string",
          nbAnimaux:"string",
          camelins:"string",
          bovins:"string",
          caprins:"string",
          ovins:"string",
          asins:"string",
          porcins:"string",
          equins:"string",
          volailles:"string",
          autres:"string",
          mouton:'string',
          vache:'string'
          

         
         
         
        },
      },
      
     
    ],

  });
  realm10.close()

  realm11 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section6_1',
        properties: {
          numeroMenage:"string",
          tracteur:"string",
          pulverisateur:"string",
          multiculteur:"string",
          charette:"string",
          charue:"string",
          houeAsineEtoile:"string",
          animauxTraie:"string",
          semoir:"string",
          groupeMotoPompe:"string",
          pompeManuelle:"string",
          petitEquipementAgricole:"string",
          panneauxSolaires:"string",
          brouette:"string",
          poussePousse:"string",
          camionnette:"string",
          tricyleUtilitaire:"string",
          refrigerateurCongelateur:"string",
          bienPro:"string",
          machineCoudre:"string",
          machineALaver:'string',
          personnesQuiTravail:'string'
           
        },
      },
      
     
    ],

  });
  realm11.close()


  realm12 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section6_2',
        properties: {
          numeroMenage:"string",
          auto:"string",
          moto:"string",
          velo:"string",
          television:"string",
          posteRadio:"string",
          climatiseur:"string",
          telephoneMobil:"string",
          cuisiniere:"string",
          bienNonPro:"string",
          foyerAmeliore:"string",
          matelas:"string",
          decodeur:"string",
          plaqueSolaire:"string",
          ventilateurBrasseur:"string",
          microOnde:'string',
          enfantsZeroQuatorze:'string',
          possedeOrdi:'string'
           
        },
      },
      
     
    ],

  });
  realm12.close()



  realmSection8 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section8',
        properties: {

          personneTravail:"string",
          mineur:"string",
          taillePre:"string",
          tailleCollecte:"string",
          differenceTaille:"string",
          explicationTaille:"string",
          nomChefPre:"string",
          prenomChefPre:"string",
          telephoneChefPre:"string",
          nomChefCollecte:"string",
          prenomChefCollecte:"string",
          telephoneChefCollecte:"string",
          explicationChef:"string",
          observation:"string",
          numeroMenage:"string"
          
           
        },
      },
      
     
    ],

  });
  realmSection8.close()


  realm13 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'section7',
        properties: {
          numeroMenage:"string",
          satisfactionBesionEducation:"string",
          satisfactionBesionSante:"string",
          premierRecoursEnfants:"string",
          premierRecoursMembre:"string",
          assuranceMaladie:"string",
          mutuelleSante:"string",
          nomMutuelleSante:"string",
          raisonsEduction:"string",
          raisonsSante:"string"
           
        },
      },
      
     
    ],

  });
  realm13.close()

 /* realm20 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'observation',
        properties: {
          numeroMenage:"string",
          ob:"string",
          explication:"string"
         
           
        },
      },
      
     
    ],

  });
  realm20.close()*/

  realm14 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'date_debut',
        properties: {
          date:"string",
          heure:"string",
          numeroMenage:'string',
          nomPrenomRepondant:"string" ,
          lienRepondantAvecLeCm:"string"
         
        },
      },
      
     
    ],

  });
  realm14.close()

  realm15 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'date_fin',
        properties: {
          date:"string",
          heure:"string",
          numeroMenage:'string'
         
        },
      },
      
     
    ],

  });
  realm15.close()

  realm16 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'nemero_ordre',
        properties: {
          numero:"string",
        
          numeroMenage:'string'
         
        },
      },
      
     
    ],

  });
  realm16.close()


  realm17 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'menage_enquete',
        properties: {
          code:"string"
         
        },
      },
      
     
    ],

  });
  realm17.close()

  realm18 = new Realm({
    path: 'rsucollecte.realm',
    schema: [
      {
        name: 'menage_valide',
        properties: {
          code:"string"
         
        },
      },
      
     
    ],

  });
  realm18.close()
 /*let x= new Realm({
  path: 'rsucollecte.realm'})
  const schemas = x.schema;

console.log("Tous les schemas : ",schemas);
x.close()*/

/*setFormAuth({
  
  username: 'mtraore',
  password: 'mtraore',
})*/
  },[])

  const onChangeText = (value: string, name: string) => {
    setFormAuth({
      ...formAuth,
      [name]: value,
    });
  };


 const notExistInSqlLite =async (enqueteur:any)=>{
  let loc=enqueteur["localites"]
  console.log("Loc venues du server : ",loc)
  console.log(  "Data====> ",enqueteur.codeEnqueteur,
    enqueteur.nomEnqueteur,
    enqueteur.prenomEnqueteur,
     enqueteur.codeControleur,
     enqueteur.nomControleur,
    enqueteur.prenomControleur,
    enqueteur.contactControleur)
  console.log("Men venues du server : ",loc[0]["menagePreidentifies"])

  if(enqueteur["dateServer"]){
    let dateServer=enqueteur["dateServer"]
    let dateNow=new Date().toISOString().split('T')[0]
   //console.log("La date du serveur <======> ",dateServer)
    if( dateServer!=dateNow){
      Alert.alert("Veuillez mettre la date et l'heure de la tablette à jour")

    }
  }

  let realm = new Realm({path: 'rsucollecte.realm'})


  realm.write(()=>{
    realm.create('enqueteur', {
      codeEnqueteur:enqueteur.codeEnqueteur,
      nomEnqueteur:enqueteur.nomEnqueteur,
      prenomEnqueteur:enqueteur.prenomEnqueteur,
      codeControleur:enqueteur.codeControleur,
      nomControleur:enqueteur.nomControleur,
      prenomControleur:enqueteur.prenomControleur,
      contactControleur:enqueteur.contactControleur,
     
    })
    ; 
  })

 for (let index = 0; index < loc.length; index++) {
 
       
        realm.write(()=>{
          realm.create('localites', {
      
            
                        codeLocalite:loc[index].codeLocalite,
                        nomRegion:loc[index].nomRegion,
                        nomProvince:loc[index].nomProvince,
                        codeRegion:loc[index].codeRegion,
                        codeProvince:loc[index].codeProvince,
                        codeCommune:loc[index].codeCommune,
                        nomCommune:loc[index].nomCommune,
      
                        libelleLocalite:loc[index].libelleLocalite,
                        zd:loc[index].zd,
                        milieuResidence:"Urbain",
                        qouta:0   
          })
          ;
      })

    
      
  
 }

  let men:any=[];
  for (let index = 0; index < loc.length; index++) {
    if(loc[index]["menagePreidentifies"]!==null){
      for (let index2 = 0; index2 < loc[index]["menagePreidentifies"].length; index2++) {
        men.push(loc[index]["menagePreidentifies"][index2])
        
      }
    }
  

  }


  console.log("Les menages qui sont dans men=====> ",men[0])

 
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

 




 console.log("Données enregistreé")

  realm.close()

  //checkInSqlLite()
  
 }
 const  loadFromSql=async ()=>{
  let realm = new Realm({path: 'rsucollecte.realm'})
  let enq :any =[];
  let loc:any=[];
  let men:any=[];
 
   enq=realm.objects("enqueteur")
   if(enq.length>0){
    var newEnq = enq.filter(function (el:any) {
      return el.codeEnqueteur == formAuth.username
            
    });
      if(newEnq.length>0){
        loc=realm.objects("localites")

       let loc2=[]

        men=realm.objects("menagePreIdentifies")
       
        for (let index = 0; index < loc.length; index++) {
          loc2.push(JSON.parse(JSON.stringify(loc[index]))) 
        }

      //  console.log("les loc locales==== ",loc2)

    let men2=[]
    for (let index = 0; index < men.length; index++) {
      men2.push(JSON.parse(JSON.stringify(men[index]))) 
    }
    console.log("les menages==== ",men2)


        for (let index = 0; index < loc2.length; index++) {
          var newMen = men2.filter(function (el:any) {
            return el.codeLocalite == loc[index].codeLocalite
                  
          })
          loc2[index]["menagePreIdentifies"]=newMen
          
        }
       
        const enqJson=JSON.stringify(enq[0])
        const newEnqJson =  JSON.parse(enqJson)
        newEnqJson.localites=loc2    
        console.log("enqueteur courant ##############",newEnqJson)
       
          auth?.enqueteurCourantEdit(newEnqJson)
         // console.log("enqueteur courant context ##############", auth?.enqueteurCourant)
  }
      }
realm.close()

 }

 const  checkInSqlLite=async ()=>{

  let realm = new Realm({path: 'rsucollecte.realm'})
  setLoadIng(true)
  
  let enq :any =[];
  let loc:any=[];
  let men:any=[];
 

   enq=realm.objects("enqueteur")
  console.log("taille en verification",enq.length)

  
  if(enq.length>0){
    var newEnq = enq.filter(function (el:any) {
      return el.codeEnqueteur == formAuth.username || el.codeControleur == formAuth.username
            
    });
   // console.log("Enqueteur ////: ",newEnq.length)
      if(newEnq.length>0){
        if(newEnq[0].codeControleur == formAuth.username){
          await AsyncStorage.setItem("profil","controleur")
        }
       else if(newEnq[0].codeEnqueteur == formAuth.username){
          await AsyncStorage.setItem("profil","enqueteur")
        }


        loc=realm.objects("localites")
        console.log("les localités==== ",loc.length)


       let loc2=[]


       
    
        men=realm.objects("menagePreIdentifies")

       // console.log("Les menage charge ===> ",men[0])
    
       
        for (let index = 0; index < loc.length; index++) {
          loc2.push(JSON.parse(JSON.stringify(loc[index]))) 
        }
        console.log("les localités==== ",loc2)

    let men2=[]
    for (let index = 0; index < men.length; index++) {
      men2.push(JSON.parse(JSON.stringify(men[index]))) 
    }
    console.log("les mendages==== ",men2)


        for (let index = 0; index < loc2.length; index++) {
          var newMen = men2.filter(function (el:any) {
            return el.codeLocalite == loc[index].codeLocalite
                  
          })
          loc2[index]["menagePreIdentifies"]=newMen
          
        }
       
        const enqJson=JSON.stringify(enq[0])
        const newEnqJson =  JSON.parse(enqJson)
        newEnqJson.localites=loc2
     
        
        //console.log("enqueteur courant menages ##############",newEnqJson["menagePreIdentifies"])
       
          auth?.enqueteurCourantEdit(newEnqJson)
         // console.log("enqueteur courant context ##############", auth?.enqueteurCourant["localites"][0])


        


        bol='true'
      }
      else{
        bol='autre'
        setLoadIng(false)
        
        Alert.alert('Attention',"Vous essayez de vous connecter sur une tablette d'un autre enqueteur qui a déja chargé ses données")
       
        /*realm.write(() => {
          realm.delete(realm.objects("enqueteur"));
          realm.delete(realm.objects("localites"));
          realm.delete(realm.objects("menagePreIdentifies"));
        }); */      
        //bol='false'
      }
   


    
   }
    else{
    
      bol='false'
    }
    realm.close()
  return bol
}

const callServer = async()=>{
  let response2:any
   
      setLoadIng(true)
      
      
      const response = await  AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'api/authenticate', JSON.stringify(
        {
          "password": "DKDV7mVAQk+--n&",
          "rememberMe": true,
          "username": "collecte"
        })).catch((error)=>{
          if(error.response){
            const splitError = error.response.data.detail.split("#");
            if (splitError[0] === "SIG") {
                Alert.alert("Problème de connexion", splitError[1]);
            } else {
                Alert.alert("Echec", "Echec de connexion au serveur");
            }  
          }
          else{
            Alert.alert('Erreur inattendue','Reessayez plus tard')
  
          }        
         // console.log("error===>",error.response.data.detail)
     setLoadIng(false)
    });
    //console.log("response",response)
    if(response){
    if(response.status==200){
       token =response.data.id_token
     
       AXIOS_INSTANCE.defaults.headers.common.Authorization = "Bearer "+token; 
       response2 =  await AXIOS_INSTANCE.post(AXIOS_INSTANCE.defaults.baseURL+'services/ciblagegeo/api/charger-donnees-enqueteur-urbain', JSON.stringify(
       { login:formAuth.username,
         password:formAuth.password
       
    })).catch((error)=>{
     setLoadIng(false)
     if(error.response){
      console.log("erreurrrrrr======>",error.response.data.detail.split("#"))


      const splitError = error.response.data.detail.split("#");
      if (splitError[0] == "SIG") {
          Alert.alert("Problème de connexion", splitError[1]);
      } else {
          Alert.alert("Echec", "Echec de connexion au serveur");
      }
    }
    else{
      Alert.alert('Erreur inattendue','Reessayez plus tard')

    }    });
    }else{
     setLoadIng(false)
     
    }

    if(response2){
       console.log("Response 2 data",response2.data)
      if(response2.status==200){
        await AsyncStorage.setItem("username",formAuth.username)
        await AsyncStorage.setItem("password",formAuth.password)
        await AsyncStorage.setItem("profil","enqueteur")
        await AsyncStorage.setItem("nomEnqueteur",response2.data["nomEnqueteur"])
        await AsyncStorage.setItem("nomControleur",response2.data["nomControleur"])
        await AsyncStorage.setItem("contactControleur",response2.data["contactControleur"])
        await AsyncStorage.setItem("prenomControleur",response2.data["prenomControleur"])
        await AsyncStorage.setItem("prenomEnqueteur",response2.data["prenomEnqueteur"])
        const typePassage=response2.data["typePassage"]
        if(typePassage=="UN"){
          await AsyncStorage.setItem('agence',"ISSP")

        }
        else if(typePassage=="DEUX"){
          await AsyncStorage.setItem('agence',"INSD")

        }


        setLoadIng(false)
           const user= {
            ...formAuth,
            token:token
          };
          auth?.login(user)
         
       // console.log("Responssssssse=====> ",response2.data)

          notExistInSqlLite(response2.data)
          loadFromSql()


       }
       else{
        setLoadIng(false)
       //  Alert.alert("Identifiants non valides")
       }
    } else{
      setLoadIng(false)
      // Alert.alert("Echec de connexion au serveur")
     }
  }
    else{
      setLoadIng(false)
      //Alert.alert("Echec de connexion au serveur")
    }
   
   
  

}

  const onSubmit =async (event: any) => {
   
   event.preventDefault();
   //callServer()
    checkInSqlLite()
    setTimeout(() => {

      if(bol=="false"){
        console.log("appel server")
        callServer()
      }
      else if (bol=="true"){
      console.log('user exist sur sql')
      setLoadIng(true)
        const user= {
          ...formAuth,
          token:"fggfg"
        };
        auth?.login(user)
      }else{
        console.log("Echec")
      }
    }, 2000);

  };
  return (
    

    <ScrollView>
  <View style={styles.container}>
    <View style={{ alignItems: 'center' }}>
      <Image style={styles.image} source={LOGO} />
    </View>
    {loadIng ? (
      <ActivityIndicator style={{ marginTop: 10 }} color="red" size={50} />
    ) : null}

    <TextInput
      autoCapitalize="none"
      style={styles.input}
      keyboardType="email-address"
      placeholder="Nom d'utilisateur"
      placeholderTextColor="#000"
      onChangeText={(text) =>
        onChangeText(text.toLowerCase().replace(/\s/g, ''), 'username')
      }
      value={formAuth?.username}
      autoCorrect={false}
    />

    <View style={{ position: 'relative' }}>
      <TextInput
        style={{
          width: '100%',
          borderWidth: 1,
          borderColor: '#4169e1',
          marginBottom: 10,
          color: 'black',
          height: 40,
          borderRadius: 6,
          paddingRight: 40, // Espace pour l'icône
          paddingLeft: 10,
        }}
        placeholder="Mot de passe"
        placeholderTextColor="#000"
        secureTextEntry={show}
        onChangeText={(text) => onChangeText(text, 'password')}
        value={formAuth?.password}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity
        style={{
          position: 'absolute',
          right: 10,
          top: 10,
        }}
        onPress={() => {
          setShow(!show);
          setEye(!eye);
          setLock(!lock);
        }}
      >
        <AntDesign
          name={show ? 'eye' : 'eyeo'}
          size={20}
          color="black"
        />
      </TouchableOpacity>
    </View>

    <TouchableOpacity
      onPress={onSubmit}
      style={
        !formAuth.username ||
        !formAuth.password ||
        formAuth.username.length < 4 ||
        formAuth.password.length < 4
          ? styles.btn2
          : styles.btn
      }
      disabled={
        !formAuth.username ||
        !formAuth.password ||
        formAuth.username.length < 4 ||
        formAuth.password.length < 4
      }
    >
      <Text style={styles.txtInput}>Se connecter</Text>
    </TouchableOpacity>
  </View>
</ScrollView>

   
      
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
    padding:30
    
  },
  txtInput:{textAlign:'center'
  ,color:'white',
  justifyContent:'center',
  paddingTop:7,
  fontSize:20
},
btnImage:{width:10,height:10},
image:{
  
   resizeMode : 'contain',
   width: 140,
    height: 140,
    borderRadius: 140 / 2,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#4169e1",
    marginBottom:50,
    marginTop:50,
   
    
},
visibilityBtn: {
  position: 'absolute',
  right: 9,
  height: 25,
  width: 25,
  padding: 0,
  marginTop: 21,
},
  btn:{
    backgroundColor:'#4169e1',
   
    height:40,
    borderRadius:6
  },
  btn2:{
    backgroundColor:'#b22222',
   
    height:40,
    borderRadius:6
  },
  header: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 50,
  },
  input: {
    borderWidth: 1,
    borderColor: '#4169e1',
    marginBottom: 10,
    color:'black',
    height:40,
    borderRadius:6
  },
});

export default LoginView;
/*let token=""
const url="http://192.168.1.157:8181/api/"
 fetch(url+"authenticate", { 
  method: 'post', 
  headers: new Headers({
      
      'Content-Type': 'application/json'
  }), 
  body:JSON.stringify(
    { username:"admin",
    password:"admin",
    rememberMe:true
    
 })
}).then(function(res) {
  
   return res.json()
 }).then(function(resJson) {
   token=resJson.id_token
   fetch("http://192.168.1.157:8081/api/charger-donnees-enqueteur", { 
    method: 'post', 
    headers: new Headers({
        
        'Content-Type': 'application/json',
        'Authorization':"Bearer "+token
    }), 
    body:JSON.stringify(
      {login:formAuth.username,
        password:formAuth.password
      
      
   })
  }).then(function(res) {
    
     return res.json()
   }).then(function(resJson) {

    const user= {
      ...formAuth,
      token:token
    };
    auth?.login(user)
    console.log(resJson)
    auth?.enqueteurCourantEdit(resJson)
    
   })
 }).catch((error) => {
  Alert.alert("Identifiants non valides")
})
;*/
