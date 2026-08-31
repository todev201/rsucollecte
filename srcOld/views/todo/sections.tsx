//import liraries
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fonts } from '../../fonts';

// create a component
const Sections = ({navigation}) => {
    return (
      <ScrollView>


<View style={styles.container}>
            <Text style={{color:'black',textAlign:'center',fontFamily:fonts.Bold,paddingBottom:11,fontSize:30}}>Veuillez choisir une section</Text>
            <View style={styles.view}>
            <TouchableOpacity 
            onPress={()=>{navigation.navigate('Identification du ménage')}}>
             <Text style={styles.text}>Identification du ménage</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate('Renseignements de controle')}}>
             <Text style={styles.text}>Renseignements de contrôle</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate('Membres du ménage (1/2)')}} >
             <Text style={styles.text}>Caracteristiques des membres du ménage</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate('Logement,eau et assainissement')}} >
             <Text style={styles.text}>Logement, eau et assainissement</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate("Moyen d'existence (1/2)")}}>
             <Text style={styles.text}>Moyens d'existence</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate('Possession de bien par le ménage (1/2)')}} >
             <Text style={styles.text}>Possession de biens par le ménage</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate('Accès aux services sociaux de base')}}>
             <Text style={styles.text}>Accès aux services sociaux de base</Text>

            </TouchableOpacity>
            </View>
            <View style={styles.view}>
            <TouchableOpacity onPress={()=>{navigation.navigate("Date et heure de fin d'enrégistrement")}} >
             <Text style={styles.text}>Terminer l'enquête</Text>

            </TouchableOpacity>
            </View>
           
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
        backgroundColor:'#f8f8ff',
    },
    text:{
        color:'white',
        textAlign:'center',
        paddingTop:14,
        fontFamily:fonts.Light,
        fontSize:17,},
    view:{
        
        borderWidth:2,
        
        borderColor:'#4169e1',
        marginBottom:20,
        width:'90%',
        borderRadius:5,
        marginTop:11,
        height:60,
        backgroundColor:'#4169e1'
        
    }
});

//make this component available to the app
export default Sections;
