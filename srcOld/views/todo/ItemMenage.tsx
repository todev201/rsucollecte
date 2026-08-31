//import liraries
import React, {PropsWithChildren, useEffect, useState} from 'react';
import {View,ActivityIndicator, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity} from 'react-native';
import Todo from './model';
import { useNavigation } from '@react-navigation/native';
import {fonts} from '../../fonts'
import useAuth from '../../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Dialog from "react-native-dialog";
import AsyncStorage from '@react-native-async-storage/async-storage';
// create a component
type TodoItemProps = PropsWithChildren<{
  todo: any;
}>;
const MenageItem = ({todo}: TodoItemProps) => {
  const auth =useAuth()
  const navigation = useNavigation();
  const[confirm,setConfirm]=useState(false)
  const[confirm2,setConfirm2]=useState(false)

  const[debut,setDebut]=useState(false)




    useEffect(()=>{
      let realm = new Realm({path: 'rsucollecte.realm'})
      let section1= realm.objects("section1").filtered(`numeroMenage=='${todo.code}'`)
      console.log("Section1======> ",section1)
      if(section1.length>0){
        setDebut(true)
    
      }
      realm.close()
    },[])

      return (

        <ScrollView>
         <View style={styles.container}>
            
    <TouchableOpacity onPress={()=>{
      setConfirm(true)
     
    }}
      >
        {todo.surnomRepondant.length>0?(
    <View><Text style={styles.text}> {todo.nomRepondant}  {todo.prenomRepondant}  dit:{todo.surnomRepondant} </Text>
    <Text style={styles.text2}>Tel:<Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.telRepondant} </Text>   
    </Text>
    <Text style={styles.text2}>Numéro concession: <Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.numeroConcession} </Text>  
    </Text>
    {todo.numeroMenage?(<Text style={styles.text2}>Numéro ménage: <Text style={{color:'blue',fontFamily:fonts.Bold}}> {todo.numeroMenage}</Text></Text>
):(null)}
    {todo.nomRepresentantConcession.length>0?(<Text style={styles.text2}>Chef de concession: <Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.nomRepresentantConcession}  {todo.prenomRepresentantConcession}</Text> 
    </Text>):(null)}
   
    
    {/*auth?.menageEnquete.includes(todo.code)?( <View style={{alignItems:'flex-end'}}><AntDesign onLongPress={()=>{ navigation.navigate("Identification du ménage")}} style={{}}  color="blue" name="edit" size={30} /></View>):(null)*/}
    </View>
    
    ):(
    <View><Text style={styles.text}>{todo.nomRepondant}  {todo.prenomRepondant}</Text>
    <Text style={styles.text2}>Tel:<Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.telRepondant} </Text>   
    </Text>
    <Text style={styles.text2}>Numéro concession: <Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.numeroConcession} </Text>  
    </Text>
    {todo.numeroMenage?(<Text style={styles.text2}>Numéro ménage: <Text style={{color:'blue',fontFamily:fonts.Bold}}> {todo.numeroMenage}</Text></Text>
):(null)}
    {todo.nomRepresentantConcession.length>0?(<Text style={styles.text2}>Chef de concession: <Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.nomRepresentantConcession}  {todo.prenomRepresentantConcession}</Text> 
    </Text>):(null)}
    {debut==true?(<View style={{alignItems:'flex-end',marginTop:20}}><Text style={{color:'red',fontFamily:fonts.Bold}}>Non terminé</Text></View>):(null)}
    {/*auth?.menageEnquete.includes(todo.code)?( <View style={{alignItems:'flex-end'}}><AntDesign onPress={()=>{ navigation.navigate("Identification du ménage")}} style={{}}   color="blue" name="edit" size={30} /></View>):(null)*/}
    </View>)}
    
    
    <Text></Text>
    </TouchableOpacity>
            
            
    <Dialog.Container visible={confirm} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
     ÊTES-VOUS SÛR D'ÊTRE DANS LE MÉNAGE DE  <Text style={{color:"green"}}>{todo.nomRepondant+" "+todo.prenomRepondant}</Text>  ET QUE LE MÉNAGE VOUS A ÉTÉ AFFECTÉ ?
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm(false)
       
      }}
      label="Non" />
      <Dialog.Button  onPress={()=>{
       setConfirm2(true)
        setConfirm(false)
         
      }} 
      label="Oui" />
     
    </Dialog.Container>

    <Dialog.Container visible={confirm2} >
      <Dialog.Title>DEMANDE DE CONFIRMATION </Dialog.Title>
      <Dialog.Description>
      <Text style={{color:"#ff4500"}}>TOUTE ERREUR DE CONFIRMATION EST PASSIBLE DE SANCTION. VOUS CONFIRMEZ ?</Text> 
      </Dialog.Description>
      <Dialog.Button 
      onPress={()=>{
        setConfirm2(false)
       
      }}
      label="Non" />
      <Dialog.Button  onPress={async ()=>{
        auth?.editionEdit("Non")
        auth?.menageCourantEdit(todo)
        await AsyncStorage.setItem('TAILLE',todo['tailleMenage'].toString())

        if (auth?.menageEnquete.includes(todo.code)) {
          navigation.navigate("Identification du ménage")
      
        } else {
          navigation.navigate("Date et heure de début d'enrégistrement")
      
        }
        setConfirm2(false)
         
      }} 
      label="Oui je confirme" />
     
    </Dialog.Container>
  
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
    fontSize:15,
   
    color:'black'
  }
});

//make this component available to the app
export default MenageItem;
