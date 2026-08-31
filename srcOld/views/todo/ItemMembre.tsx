//import liraries
import React, {PropsWithChildren, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity, Alert} from 'react-native';
import Todo from './model';
import { useNavigation } from '@react-navigation/native';
import {fonts} from '../../fonts'
import useAuth from '../../utilities/hook/useAuth';
import  Realm from "realm";
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Item } from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import Dialog from "react-native-dialog";

// create a component
type TodoItemProps = PropsWithChildren<{
  todo: any;
}>;
const MembreItem = ({todo}: TodoItemProps) => {
  const auth=useAuth()
  const[test,setTest]=useState('')
    const[confirm,setConfirm]=useState(false)
    const navigation = useNavigation();
    useEffect(()=>{
    console.log(test)
    },[test])

    const deletePersonByNurmero = (numero) => {
      let realm = new Realm({path: 'rsucollecte.realm'})
      // Find the Person object with the specified name
      const personToDelete = realm.objects('section3_1').filtered(`numeroOrdre=='${numero}'`).filtered(`numeroMenage=='${auth?.menageCourant.code}'`);
      const personToDelete2 = realm.objects('section3_2').filtered(`numeroOrdre=='${numero}'`).filtered(`numeroMenage=='${auth?.menageCourant.code}'`);
    
      // Check if the object exists
      if (personToDelete.length > 0) {
        // Start a Realm transaction to delete the object
        realm.write(() => {
          realm.delete(personToDelete);
        });
       
     
    };

    if (personToDelete2.length > 0) {
      // Start a Realm transaction to delete the object
      realm.write(() => {
        realm.delete(personToDelete2);
      });
    Alert.alert("Suppression",`Le membre avec le numero ordre "${numero}" supprimé avec succes.`);
    setTest('ok')
  }
  realm.close()
 }

  return (
      
    <ScrollView>
      <View style={styles.container}>
        <TouchableOpacity onPress={()=>{
          auth?.numeroOrdreCourantEdit(todo['partie1'].numeroOrdre)
          navigation.navigate('Membres du ménage (1/2)')
         // Alert.alert('Implementation en cours')
          }}>
      <Text style={styles.text}> {todo['partie1'].numeroOrdre} {todo['partie1'].nom}  {todo['partie1'].prenom}   </Text>
      

      {todo['partie1'].numeroOrdre!='1'?(<View style={{alignItems:'flex-end'}}>
        <AntDesign  name='delete' onPress={()=>{
         setConfirm(true)
        }
          } color={'red'} size={20}/>
      </View>):(null)}

        </TouchableOpacity>
      
        {confirm?(<View>
    <Dialog.Container visible={confirm} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      Voullez-vous vraiment supprimer <Text style={{color:'#ff4500'}}>  {todo['partie1'].nom}  {todo['partie1'].prenom} </Text> 
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm(false)
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
         deletePersonByNurmero(todo['partie1'].numeroOrdre)
        setConfirm(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>
  </View>):(null)}
    </View>
    </ScrollView>
    
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation: 1,
    marginBottom:1,
    marginTop:1,

    backgroundColor:'#f8f8ff',
   
   borderBottomWidth:1,
    
    borderBottomColor:'#4169e1'
  },
  text:{
    textAlign:'center',
    fontSize:18,
    fontFamily:fonts.Bold,
    color:'black'
  },
  text2:{
    textAlign:'center',
    fontSize:18,
    color:'black'
  }
});

//make this component available to the app
export default MembreItem;
