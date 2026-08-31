//import liraries
import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert,ScrollView, TouchableOpacity, Button } from 'react-native';
import { fonts } from '../fonts';
import useAuth from '../utilities/hook/useAuth';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component'
import AntDesign from 'react-native-vector-icons/AntDesign';
import CheckBox from '@react-native-community/checkbox'
import AsyncStorage from '@react-native-async-storage/async-storage';
// create a component


const Regle = ({navigation}) => {
    const auth=useAuth()
  
   const getData=async ()=>{

    const nomEnqueteur =await AsyncStorage.getItem("nomEnqueteur")
    const nomControleur = await AsyncStorage.getItem("nomControleur")
    const contactControleur =await AsyncStorage.getItem("contactControleur")
    const prenomControleur = await AsyncStorage.getItem("prenomControleur")
    const prenomEnqueteur =await AsyncStorage.getItem("prenomEnqueteur")

    setNomprenomEnq(nomEnqueteur+" "+prenomEnqueteur)
    setContactCon(contactControleur)
    setNomprenomCon(nomControleur+ " "+prenomControleur)



   }
    

    /**
     * 
     * 
     *  setCodeControleur(auth?.enqueteurCourant.codeControleur)
      setContactControleur(auth?.enqueteurCourant.contactControleur)
      setNomControleur(auth?.enqueteurCourant.nomControleur)
      setPrenomControleur(auth?.enqueteurCourant.prenomControleur)

      setCodeEnqueteur(auth?.enqueteurCourant.codeEnqueteur.toString())
      setNomEnqueteur(auth?.enqueteurCourant.nomEnqueteur)
      setPrenomEnqueteur(auth?.enqueteurCourant.prenomEnqueteur)

     * 
     */

  const [nomPrenomEnq,setNomprenomEnq]=useState('')
  const [nomPrenomCon,setNomprenomCon]=useState('')

  const [contactCon,setContactCon]=useState('')
  const [isSelected,setSelection]=useState(false)

useEffect(()=>{
  navigation.setOptions({headerRight: () => (
    <Button
      onPress={() =>   auth?.logout()}
      title="DECONNEXION"
      color="red"
    />
  )})
  getData()
//setNomprenomEnq(auth?.enqueteurCourant.nomEnqueteur+" "+auth?.enqueteurCourant.prenomEnqueteur)
//setContactCon(auth?.enqueteurCourant.contactControleur)
//setNomprenomCon(auth?.enqueteurCourant.nomControleur+ " "+auth?.enqueteurCourant.prenomControleur)
},[])
   
    return (
        <ScrollView>

          <View style={styles.container}>
            <Text style={styles.tText}>Renseigments de controle</Text>
          </View>
          
          <Text style={{textAlign:'center',fontFamily:fonts.Bold,marginTop:20,fontSize:20,color:'black'}}>Contrôleur</Text>
          <View style={styles.container2}>
              <Text style={styles.label}>Nom  :   <Text style={styles.data}>{nomPrenomCon.split(' ')[0]}</Text></Text>
              <Text style={styles.label}>Prénom  :   <Text style={styles.data}>{nomPrenomCon.split(' ')[1]}</Text></Text>


          </View>
          <View style={{backgroundColor:'#f5fffa'}}>
            <Text style={styles.label}>Contact  :   <Text style={styles.data}>{contactCon}</Text></Text>
</View>



          <Text style={{textAlign:'center',fontFamily:fonts.Bold,fontSize:20,color:'black'}}>Enquêteur</Text>

          <View style={styles.container2}>
              <Text style={styles.label}>Nom  :   <Text style={styles.data}>{nomPrenomEnq.split(" ")[0]}</Text></Text>
              <Text style={styles.label}>Prénom  :   <Text style={styles.data}>{nomPrenomEnq.split(" ")[1]}</Text></Text>


          </View>


          <View style={styles.container}>
            <Text style={styles.tText}>Règles de base pour la collecte</Text>
          </View>
              <Text style={styles.label}>1  :   <Text style={styles.data2}>Mettre à jour la date et l'heure de la tablette avant de commencer </Text></Text>
              <Text style={styles.label}>2  :   <Text style={styles.data2}>Commencer par le chef de ménage puis la ou les conjoint(es) ensuite les enfants</Text></Text>
              <Text style={styles.label}>3  :   <Text style={styles.data2}>Les champs obligatoires sont matérialisés par * à la fin du label</Text></Text>
              <Text style={styles.label}>4  :   <Text style={styles.data2}>Si au moins un des champs obligatoires n'est pas renseigné le bouton "Suivant" reste rouge et inactif</Text></Text>
              <Text style={styles.label}>5  :   <Text style={styles.data2}>Il faut toujours activer la localisation/position du téléphone pour que la recherche des coordonnées puisse aboutir</Text></Text>
              <Text style={styles.label}>6  :   <Text style={styles.data2}>Si l'application demande à acceder à la position GPS il faut accepter en choisissant la première reponse</Text></Text>
              <Text style={styles.label}>7  :   <Text style={styles.data2}>Si l'application demande à acceder à la camera, il faut accepter en choisissant la première reponse</Text></Text>
              <Text style={styles.label}>8  :   <Text style={styles.data2}>Vérifier dès que possible la coherence des informations avant de les collecter </Text></Text>



              {isSelected?(<View style={{justifyContent:'center',alignItems:'center'}}>


<TouchableOpacity 

onPress={()=>{

    navigation.navigate('Accueil')
}}
style={{backgroundColor:'#4169e1',
borderRadius:5,
width:'50%',height:50,
marginBottom:20,
borderWidth:2,
borderColor:'black'

}} >

<Text style={styles.tText2}>Commencer</Text>

</TouchableOpacity>
          </View>):(null)}  
         
          <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          
          onValueChange={setSelection}
          style={styles.checkbox}
        />
        <Text style={styles.label3}>Lues et prises en compte ?</Text>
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
        backgroundColor: '#4169e1',
    },
    label:{
        color:'black',
        textAlign:'center',
        fontFamily:fonts.SemiBold,
       padding:20,
        fontSize:15

    },
    label2:{
        color:'black',
        textAlign:'center',
        fontFamily:fonts.SemiBold,
       padding:10,
        fontSize:15

    },
    head:{
color:'black'
    },
    text:{},
    row:{},

   

    data2:{
        color:'#dc143c',
        textAlign:'center',
        fontFamily:fonts.SemiBold,
       
        fontSize:20

    },
    data:{
        color:'#4169e1',
        textAlign:'center',
        fontFamily:fonts.SemiBold,
       
        fontSize:15

    },

    container2: {
        flexDirection:'row',
        flex: 1,
       alignItems:'center',
        //alignItems: 'center',
        justifyContent:'center',
        backgroundColor: '#f5fffa',
        
       
      
    },
    container2_1: {
        flexDirection:'row',
        flex: 1,
        
        //alignItems: 'center',
        
        backgroundColor: '#f5fffa',
        
       
      
    },
    tText:{color:'white',textAlign:'center',fontFamily:fonts.SemiBold,width:'90%',fontSize:20},
    tText2:{color:'white',
    textAlign:'center',
    fontFamily:fonts.SemiBold,
   fontSize:20,
paddingTop:10},
checkboxContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  checkbox: {
    alignSelf: 'center',
    backgroundColor:'#4169e1'
  },
  label3: {
    margin: 8,
    color:'black',
    fontFamily:fonts.Black,
    fontSize:15
  },


});

//make this component available to the app
export default Regle;
