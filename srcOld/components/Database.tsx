//import liraries
import React, { Component,useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { openDatabase } from 'react-native-sqlite-storage';
import {Caracteristique, Identification, Localite, LogementEau, MenagePre, MoyenExistence, PossessionBien, RenseignementControle, ServiceSociaux} from './interfaces'
import Realm from 'realm';
export const db = openDatabase({ name: 'testRsuCollecte.db' });


// create a component
const Database = () => {
    const [formData, setFormData] = useState()
    let realm
    let realm2
    let realm3
   
   /* useEffect(()=>{
        

        realm = new Realm({
            path: 'RsuCollectDatabase6.realm',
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

          realm2 = new Realm({
            path: 'RsuCollectDatabase6.realm',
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

          realm3 = new Realm({
            path: 'RsuCollectDatabase6.realm',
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
                  tailleMenage: 'int'}
               
              },
              
             
            ],

          });



         
    },[])*/

    /*  

    {
                 
              },
              {
                 
                  }
              }


    */

    /////////////////////////////Section Menage PréIdentifié///////////////////////////////////////////////
        const [MenagePreIdentifie, setMenagePreIdentifie] = useState<MenagePre>({
            numMenage: '',
            nomRepondant: '',
            prenomRepondant: '',
            surnomRepondant: '',
            telRepondant: '',
            tailleMenage: '',
        })
    /////////////////////////Section 0/////////////////////////////////////////////////////////////////////
    const [localite, setLocalite] = useState<Localite>({
        codeRegion: '',
        nomRegion:'',
        codeProvince:'',
        nomProvince:'',
        codeCommune:'',
        nomCommune:'',
        milieuResidence:'',
        codeLocalite:'',
        nomLocalite:'',
    })
    ////////////////Section 1/////////////////////////////////////////////////////////////////////////
    const [sectionIdentification, setSectionIdentification] = useState<Identification>({
        codeRegion: '',
        nomRegion:'',
        codeProvince:'',
        nomProvince:'',
        codeCommune:'',
        nomCommune:'',
        milieuResidence:'',
        codeLocalite:'',
        nomLocalite:'',
        nomQuartier:'',
        longitude:'',
        latitude:'',
        numMenage:'',
        tailleMenage:''
    })
    ///////////////////////Section 2///////////////////////////////////////////////////
    const [sectionRenseignementCont, setSectionRenseignementCont] = useState<RenseignementControle>({
        date: '',
        codeAgent: '',
        nomPrenom: '',
        contact: '',
        codeControleur: '',
        nomPrenomControleur: '',
        contactControleur: '',
        heureDebut: '',
        heureFin: '',
        duree: ''
    })
    
    
    ///////////////////////Section Trois//////////////////////////////////////////
    const [sectionCaracteristique, setSectionCaracteristique] = useState<Caracteristique>({
        numOrdre: '',
        nomMembre: '',
        prenomMembre: '',
        surnomMembre: '',
        telephoneMembre: '',
        sexeMembre: '',
        dateNaissance: '',
        possessionActeNais: '',
        age: '',
        typeDocument: '',
        refDocument: '',
        etatMatrimonial: '',
        lienParent: '',
        repondantMenage: '',
        photo: '',
        statut: '',
        numWuri: '',
        etatPereBiologique: '',
        etatMereBiologique: '',
        numOrdreBiologique: '',
        numOrdreResponsable: '',
        handicapMajeur: '',
        scolariseActuel: '',
        niveauEtude: '',
        categorieSociauxPro: '',
    })
    
    //////////////////////Section Quatres/////////////////////////////////////////
    const [sectionLogement, setSectionLogement] = useState<LogementEau>({
        zoneResidence: '',
        typeLogement: '',
        principaleSoureEau: '',
        natureMureBatiment: '',
        natureToitBatiment: '',
        natureSolBatiment: '',
        principalModeEclairage: '',
        typeAisance: '',
        statutOccupationLog: '',
        principaleSourceEnergie: '',
        nombrePieceLogement: ''
    })
    /////////////////////////Section Cinq//////////////////////////////////////////
    const [sectionMoyenExist, setSectionMoyenExist] = useState<MoyenExistence>({
        superficieTotalTerre: '',
        superficieExploitee: '',
        superficieTotalCultureViv: '',
        superficieTotalCultureRent: '',
        nombreRepasJours: '',
        recoursAide: '',
        origine: '',
        possessionAnimaux: '',
        camelin: '',
        bovins: '',
        caprins: '',
        ovins: '',
        equins: '',
        asins: '',
        porcins: '',
        volaille: '',
        autres: '',
        nombreTotalAnimaux: ''
    })
    
    ////////////////////////Section Six/////////////////////////////////////////////
    const [sectionPossessionBien, setSectionPossessionBien] = useState<PossessionBien>({
        tracteur: '',
        pulvérisateur: '',
        multiculteur: '',
        charrette: '',
        charrue: '',
        houeAsineEtoile: '',
        animauxdetrait: '',
        semoir: '',
        groupeMotoPompe: '',
        pompeManuelle: '',
        petitEquipementAgricole: '',
        panneauxSolaires: '',
        brouette: '',
        poussePousse: '',
        camionnette: '',
        tricycleUtilitaire: '',
        refrigerateurCongélateur: '',
        machineCoudre: '',
        nombreTotalBienProductif: '',
        auto: '',
        moto: '',
        velo: '',
        television: '',
        posteRadio: '',
        climatisseur: '',
        telephoneMobile: '',
        cuisinière: '',
        foyerAmeliorer: '',
        matelas: '',
        decodeur: '',
        plaqueSolaire: '',
        nombreTotalBienNonProductif: ''
    })
    ////////////////////////Section Septs/////////////////////////////////////////
    const [sectionServiceSauciaux, setSectionServiceSauciaux] = useState<ServiceSociaux>({
        satisfactionFinanciereEducation: '',
        raisonsDiffEducation: '',
        satisfactionFinanciereSante: '',
        raisonsDiffSante: '',
        prioriteCentreSante: '',
        affiliationMutuelSante: '',
        couvertureAssureMaladie: ''
    }
    )
    

    const creationDesTables =async ()=>{
        (await db).transaction((tx) => {
            tx.executeSql(
                'CREATE TABLE IF NOT EXISTS table_caracteristique (numOrdre INTEGER,nomMembre TEXT,prenomMembre TEXT,surnomMembre TEXT,telephoneMembre TEXT,sexeMembre INTEGER,dateNaissance TEXT,possessionActeNais INTEGER,age INTEGER,typeDocument INTEGER,refDocument TEXT,etatMatrimonial INTEGER,lienParent INTEGER,repondantMenage INTEGER,photo BLOB,statut INTEGER,numWuri TEXT,etatPereBiologique INTEGER,etatMereBiologique INTEGER,numOrdreBiologique TEXT,numOrdreResponsable TEXT,handicapMajeur TEXT,scolariseActuel INTEGER,niveauEtude INTEGER,categorieSociauxPro INTEGER,numMenage TEXT);'
                ); 
    
               

                  /* tx.executeSql(
                    "SELECT * FROM enqueteur WHERE codeEnqueteur ="+"ffff"        ,            [],
                    (tx, results) => {
                        console.log(results["rows"])
                      console.log('Table Enqueteur créée!');
                    }
                   );*/

                   /**
                    codeEnqueteur,nomEnqueteur,prenomEnqueteur,codeControleur,nomControleur,prenomControleur,contactControleur
                    * 
                    */
                  
                   tx.executeSql(
                    'CREATE TABLE IF NOT EXISTS enqueteur(codeEnqueteur TEXT,nomEnqueteur TEXT,prenomEnqueteur TEXT,codeControleur TEXT,nomControleur TEXT,prenomControleur TEXT,contactControleur TEXT);',
                    [],
                    (tx, results) => {
                      console.log('Table Enqueteur créée!');
                    }
                   );
                   
                   tx.executeSql(
                       'CREATE TABLE IF NOT EXISTS localites(codeLocalite TEXT,codeRegion TEXT,nomRegion TEXT,codeProvince TEXT,nomProvince TEXT,codeCommune TEXT,nomCommune TEXT,milieuResidence TEXT,libeleLocalite TEXT,zd BOOLEAN, quota INTEGER);',
                       [],
                       (tx, results) => {
                         console.log('Table Localite créée!');
                       }
                      );
                   
                    
                   
                   
                      tx.executeSql(
                       'CREATE TABLE IF NOT EXISTS menagePres(code TEXT,nomRepondant TEXT,prenomRepondant TEXT,surnomRepondant TEXT,telRepondant TEXT,tailleMenage INTEGER,codeLocalite TEXT,numCoupon Text,FOREIGN KEY(codeLocalite) REFERENCES localites(codeLocalite));',
                       [],
                       (tx, results) => {
                         console.log('Table menagePre créée!');
                       }
                      );
                   
                    
                   
                   

    tx.executeSql(
        'CREATE TABLE IF NOT EXISTS table_identification(codeRegion INTEGER,nomRegion TEXT,codeProvince INTEGER,nomProvince TEXT,codeCommune INTEGER,nomCommune TEXT,milieuResidence TEXT,codeLocalite INTEGER,nomLocalite TEXT,nomQuartier TEXT,longitude TEXT,latitude TEXT,numMenage INTEGER,tailleMenage INTEGER, FOREIGN KEY(codeLocalite) REFERENCES table_localite(codeLocalite), FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage));'
        );   
       
    tx.executeSql(
            'CREATE TABLE IF NOT EXISTS table_renseignement(date DATE,codeAgent INTEGER,nomPrenom TEXT,contact TEXT,codeControleur INTEGER,nomPrenomControleur TEXT,contactControleur TEXT,heureDebut TEXT,heureFin TEXT,duree TEXT,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage));'
            );   

   
    tx.executeSql(
        'CREATE TABLE IF NOT EXISTS table_Logement (zoneResidence TEXT,typeLogement TEXT,principaleSoureEau TEXT,natureMureBatiment TEXT,natureToitBatiment TEXT,natureSolBatiment TEXT,principalModeEclairage TEXT,typeAisance TEXT,statutOccupationLog TEXT,principaleSourceEnergie TEXT,nombrePieceLogement INTEGER,numMenage INTEGER,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage));'
        );
    tx.executeSql(
            'CREATE TABLE IF NOT EXISTS table_Moyens (superficieTotalTerre TEXT,superficieExploitee TEXT,superficieTotalCultureViv TEXT,superficieTotalCultureRent TEXT,nombreRepasJours INTEGER,recoursAide TEXT,origine TEXT,possessionAnimaux TEXT,camelin TEXT,bovins TEXT,caprins TEXT,ovins TEXT,equins TEXT,asins TEXT,porcins TEXT,volaille TEXT,autres TEXT,nombreTotalAnimaux INTEGER,numMenage INTEGER,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage));'
            ); 
    tx.executeSql(
                'CREATE TABLE IF NOT EXISTS table_Possession (tracteur TEXT,pulvérisateur TEXT,multiculteur TEXT,charrette TEXT,charrue TEXT,houeAsineEtoile TEXT,animauxdetrait TEXT,semoir TEXT,groupeMotoPompe TEXT,pompeManuelle TEXT,petitEquipementAgricole TEXT,panneauxSolaires TEXT,brouette TEXT,poussePousse TEXT,camionnette TEXT,tricycleUtilitaire TEXT,refrigerateurCongélateur TEXT,machineCoudre TEXT,nombreTotalBienProductif TEXT,auto TEXT,moto TEXT,velo TEXT,television TEXT,posteRadio TEXT,climatisseur TEXT,telephoneMobile TEXT,cuisinière TEXT,foyerAmeliorer TEXT,matelas TEXT,decodeur TEXT,plaqueSolaire TEXT,nombreTotalBienNonProductif TEXT,numMenage INTEGER,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage));'
                ); 
    tx.executeSql(
                    'CREATE TABLE IF NOT EXISTS table_Service (satisfactionFinanciereEducation TEXT,raisonsDiffEducation TEXT,satisfactionFinanciereSante TEXT,raisonsDiffSante TEXT,prioriteCentreSante TEXT,affiliationMutuelSante TEXT,couvertureAssureMaladie TEXT,numMenage INTEGER,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage));'
                    ); 
        
    }
    )
    }

    useEffect(()=>{
        creationDesTables()
    },[])
    ///////////////////////////////Creation des tables Localite et menage pr-identifié///////////////////////////////////////
    
 
    
    
    
   /* const saveDataIdentification = async () => {
        (await db).transaction((tx) => {
    
    
        tx.executeSql(
            'INSERT INTO table_identification (codeRegion,nomRegion,codeProvince,nomProvince,codeCommune,nomCommune,milieuResidence,codeLocalite,nomLocalite,nomQuartier,longitude,latitude, numMenage,tailleMenage) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [sectionIdentification.codeRegion,sectionIdentification.nomRegion,sectionIdentification.codeProvince,sectionIdentification.nomProvince, sectionIdentification.codeCommune,sectionIdentification.nomCommune,sectionIdentification.milieuResidence,sectionIdentification.codeLocalite, sectionIdentification.nomLocalite,sectionIdentification.nomQuartier,sectionIdentification.longitude,sectionIdentification.latitude,sectionIdentification.numMenage,sectionIdentification.tailleMenage],
                (tx, results) => {
                    console.log('Results', results.rowsAffected);
                    if (results.rowsAffected > 0) {
                      Alert.alert(
                        'Success',
                        'Vous avez enregistré la section Identification des ménages!!',
                        [
                          {
                            text: 'Ok',
                                onPress:navigation.navigate('Accueil'),
                          },
                        ],
                        {cancelable: false},
                      );
                    } else Alert.alert('Enregistrement échoué');
                  },
                  error => {
                    console.log(error);
                  },
                )
            },
        )
    
    }
        
    
        const saveDataRenseignement = async () => {
            (await db).transaction((tx) => {
            
                tx.executeSql(
                    'INSERT INTO table_renseignement (date,codeAgent,nomPrenom,contact,codeControleur,nomPrenomControleur,contactControleur,heureDebut,heureFin,duree,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage)) VALUES(?,?,?,?,?,?,?,?,?,?)',
                    [sectionRenseignementCont.date, sectionRenseignementCont.codeAgent, sectionRenseignementCont.nomPrenom, sectionRenseignementCont.contact, sectionRenseignementCont.codeControleur, sectionRenseignementCont.nomPrenomControleur, sectionRenseignementCont.contactControleur, sectionRenseignementCont.heureDebut, sectionRenseignementCont.heureFin, sectionRenseignementCont.duree, MenagePreIdentifie.numMenage],
                    (tx, results) => {
                        console.log('Results', results.rowsAffected);
                        if (results.rowsAffected > 0) {
                          Alert.alert(
                            'Success',
                            'Vous avez enregistré la section Renseignement!!!',
                            [
                              {
                                text: 'Ok',
                                onPress:navigation.navigate('Accueil'),
                              },
                            ],
                            {cancelable: false},
                          );
                        } else Alert.alert('Enregistrement échoué');
                      },
                      error => {
                        console.log(error);
                      },
                    )
                },
            )
        
        }
            
    const saveDataCaracteristique = async () => {
        (await db).transaction((tx) => {
    
         
    
    tx.executeSql(
                'INSERT INTO table_caracteristique (numOrdre INTEGER,nomMembre TEXT,prenomMembre TEXT,surnomMembre TEXT,telephoneMembre TEXT,sexeMembre TEXT,dateNaissance DATE,possessionActeNais TEXT,age INTEGER,typeDocument TEXT,refDocument TEXT,etatMatrimonial TEXT,lienParent TEXT,repondantMenage TEXT,photo BLOB,statut TEXT,numWuri TEXT,etatPereBiologique TEXT,etatMereBiologique TEXT,numOrdreBiologique TEXT,numOrdreResponsable TEXT,handicapMajeur TEXT,scolariseActuel TEXT,niveauEtude TEXT,categorieSociauxPro TEXT,numMenage INTEGER,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage)) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                [sectionCaracteristique.numOrdre,sectionCaracteristique.nomMembre,sectionCaracteristique.prenomMembre,sectionCaracteristique.surnomMembre,sectionCaracteristique.telephoneMembre,sectionCaracteristique.sexeMembre,sectionCaracteristique.dateNaissance,sectionCaracteristique.possessionActeNais,sectionCaracteristique.age,sectionCaracteristique.typeDocument,sectionCaracteristique.refDocument,sectionCaracteristique.etatMatrimonial,sectionCaracteristique.lienParent, sectionCaracteristique.repondantMenage,sectionCaracteristique.photo,sectionCaracteristique.statut,sectionCaracteristique.numWuri,sectionCaracteristique.etatPereBiologique,sectionCaracteristique.etatMereBiologique,sectionCaracteristique.numOrdreBiologique,sectionCaracteristique.numOrdreResponsable,sectionCaracteristique.handicapMajeur,sectionCaracteristique.scolariseActuel,sectionCaracteristique.niveauEtude,sectionCaracteristique.categorieSociauxPro,MenagePreIdentifie.numMenage],
                (tx, results) => {
                    console.log('Results', results.rowsAffected);
                    if (results.rowsAffected > 0) {
                      Alert.alert(
                        'Success',
                        'Vous avez enregistré la section Caractéristique!!!',
                        [
                          {
                            text: 'Ok',
                            onPress:navigation.navigate('Accueil'),
                          },
                        ],
                        {cancelable: false},
                      );
                    } else Alert.alert('Enregistrement échoué');
                  },
                  error => {
                    console.log(error);
                  },
                )
            },
        )
    
    }
    const saveDataLogement = async () => {
        (await db).transaction((tx) => {
    
           
    
    tx.executeSql(
            'INSERT INTO table_Logement (zoneResidence,typeLogement,principaleSoureEau,natureMureBatiment,natureToitBatiment,natureSolBatiment,principalModeEclairage,typeAisance,statutOccupationLog,principaleSourceEnergie,nombrePieceLogement INTEGER,numMenage INTEGER,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage)) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
            [sectionLogement.zoneResidence, sectionLogement.typeLogement,sectionLogement.principaleSoureEau,sectionLogement.natureMureBatiment,sectionLogement.natureToitBatiment,sectionLogement.natureSolBatiment,sectionLogement.principalModeEclairage,sectionLogement.typeAisance,sectionLogement.statutOccupationLog,sectionLogement.principaleSourceEnergie,sectionLogement.nombrePieceLogement,MenagePreIdentifie.numMenage],
            (tx, results) => {
                console.log('Results', results.rowsAffected);
                    if (results.rowsAffected > 0) {
                      Alert.alert(
                        'Success',
                        'Vous avez enregistré la section Logement, Eau et Assainissement!!!',
                        [
                          {
                            text: 'Ok',
                            onPress:navigation.navigate('Accueil'),
                          },
                        ],
                        {cancelable: false},
                      );
                    } else Alert.alert('Enregistrement échoué');
                  },
                  error => {
                    console.log(error);
                  },
                )
            },
        )
    
    }
    const saveDataMoyenExistence = async () => {
        (await db).transaction((tx) => {
          
    tx.executeSql(
            'INSERT INTO table_Moyens (superficieTotalTerre,superficieExploitee,superficieTotalCultureViv,superficieTotalCultureRent,nombreRepasJours,recoursAide,origine,possessionAnimaux,camelin,bovins,caprins,ovins,equins,asins,porcins,volaille,autres,nombreTotalAnimaux,numMenage,FOREIGN KEY(numMenage) REFERENCES table_menagePre(numMenage)) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,)',
            [sectionMoyenExist.superficieTotalTerre,sectionMoyenExist.superficieExploitee,sectionMoyenExist.superficieTotalCultureViv,sectionMoyenExist.superficieTotalCultureRent,sectionMoyenExist.nombreRepasJours,sectionMoyenExist.recoursAide,sectionMoyenExist.origine,sectionMoyenExist.possessionAnimaux,sectionMoyenExist.camelin,sectionMoyenExist.bovins,sectionMoyenExist.caprins,sectionMoyenExist.ovins,sectionMoyenExist.equins,sectionMoyenExist.asins,sectionMoyenExist.porcins,sectionMoyenExist.volaille,sectionMoyenExist.autres,sectionMoyenExist.nombreTotalAnimaux,MenagePreIdentifie.numMenage],
            (tx, results) => {
                console.log('Results', results.rowsAffected);
                if (results.rowsAffected > 0) {
                  Alert.alert(
                    'Success',
                    'Vous avez enregistré la section Moyen Existence!!!',
                    [
                      {
                        text: 'Ok',
                        onPress:navigation.navigate('Accueil'),
                      },
                    ],
                    {cancelable: false},
                  );
                } else Alert.alert('Enregistrement échoué');
              },
              error => {
                console.log(error);
              },
            )
        },
    )
    
    }
       
    const saveDataPossessionBien = async () => {
        (await db).transaction((tx) => {
           
    
    tx.executeSql(
            'INSERT INTO table_Possession(tracteur,pulvérisateur,multiculteur,charrette,charrue,houeAsineEtoile,animauxdetrait,semoir,groupeMotoPompe,pompeManuelle,petitEquipementAgricole,panneauxSolaires,brouette,poussePousse,camionnette,tricycleUtilitaire,refrigerateurCongélateur,machineCoudre,nombreTotalBienProductif,auto,moto,velo,television,posteRadio,climatisseur,telephoneMobile,cuisinière,foyerAmeliorer,matelas,decodeur,plaqueSolaire,nombreTotalBienNonProductif) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [sectionPossessionBien.tracteur,  sectionPossessionBien.pulvérisateur,sectionPossessionBien.multiculteur,sectionPossessionBien.charrette,sectionPossessionBien.charrue,sectionPossessionBien.houeAsineEtoile,sectionPossessionBien.animauxdetrait,sectionPossessionBien.semoir,sectionPossessionBien.groupeMotoPompe,sectionPossessionBien.pompeManuelle,sectionPossessionBien.petitEquipementAgricole,sectionPossessionBien.panneauxSolaires,sectionPossessionBien.brouette,sectionPossessionBien.poussePousse,sectionPossessionBien.camionnette,sectionPossessionBien.tricycleUtilitaire,sectionPossessionBien.refrigerateurCongélateur,sectionPossessionBien.machineCoudre,sectionPossessionBien.nombreTotalBienProductif,sectionPossessionBien.auto,sectionPossessionBien.moto,sectionPossessionBien.velo,sectionPossessionBien.television,sectionPossessionBien.posteRadio,sectionPossessionBien.climatisseur,sectionPossessionBien.telephoneMobile,sectionPossessionBien.cuisinière,sectionPossessionBien.foyerAmeliorer,sectionPossessionBien.matelas,sectionPossessionBien.decodeur,sectionPossessionBien.plaqueSolaire,sectionPossessionBien.nombreTotalBienNonProductif, MenagePreIdentifie.numMenage],
            (tx, results) => {
                console.log('Results', results.rowsAffected);
                if (results.rowsAffected > 0) {
                  Alert.alert(
                    'Success',
                    'Vous avez enregistré la table_Possession de Bien!!!',
                    [
                      {
                        text: 'Ok',
                        onPress:navigation.navigate('Accueil'),
                      },
                    ],
                    {cancelable: false},
                  );
                } else Alert.alert('Enregistrement échoué');
              },
              error => {
                console.log(error);
              },
            )
        },
    )
    }
    
    const saveDataServices = async () => {
        (await db).transaction((tx) => {
          
    tx.executeSql(
            'INSERT INTO table_Service(satisfactionFinanciereEducation,raisonsDiffEducation,satisfactionFinanciereSante,raisonsDiffSante,prioriteCentreSante,affiliationMutuelSante,couvertureAssureMaladie,numMenage) VALUES (?,?,?,?,?,?,?,?)',
            [sectionServiceSauciaux.satisfactionFinanciereEducation,sectionServiceSauciaux.raisonsDiffEducation,sectionServiceSauciaux.satisfactionFinanciereSante,sectionServiceSauciaux.raisonsDiffSante,sectionServiceSauciaux.affiliationMutuelSante,sectionServiceSauciaux.couvertureAssureMaladie,MenagePreIdentifie.numMenage],
            (tx, results) => {
                console.log('Results', results.rowsAffected);
                if (results.rowsAffected > 0) {
                  Alert.alert(
                    'Success',
                    'Vous avez enregistré la table_Possession de Bien!!!',
                    [
                      {
                        text: 'Ok',
                        onPress:navigation.navigate('Accueil'),
                      },
                    ],
                    {cancelable: false},
                  );
                } else Alert.alert('Enregistrement échoué');
              },
              error => {
                console.log(error);
              },
            )
        },
    )}
    */
    
    ///////////////////////////////////////////Affichage//////////////////////////////////////////////////////////////////////////////////////
    useEffect(() => {
        getData();
      }, []);
    ///////////////////////////////////////Affichage Identification/////////////////////////////////////////////////
    const getData = async () => {
        (await db).transaction(tx => {
          tx.executeSql('SELECT * FROM  table_identification JOIN table_renseignement where table_identification.numMenage = table_renseignement.numMenage JOIN table_Logement where table_identification.numMenage = table_Logement.numMenage JOIN table_Moyens ON table_identification.numMenage = table_Moyens.numMenage JOIN table_Possession where table_identification.numMenage = table_Possession.numMenage JOIN table_Service where table_identification.numMenage = table_Service.numMenage', [], (tx, results) => {
            var temp = [];
            for (let i = 0; i < results.rows.length; ++i)
              temp.push(results.rows.item(i));
            setFormData(temp);
          });
        });
      };
    
    return (
        <View style={styles.container}>
            <Text></Text>
        </View>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },
});

//make this component available to the app
export default Database;
