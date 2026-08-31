//import liraries
import React, {PropsWithChildren, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity, ActivityIndicator} from 'react-native';
import Todo from './model';
import { useNavigation } from '@react-navigation/native';
import {fonts} from '../../fonts'
import useAuth from '../../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';

// create a component
type TodoItemProps = PropsWithChildren<{
  todo: any;
}>;
const MenageItem2 = ({todo}: TodoItemProps) => {
  const auth =useAuth()
    const navigation = useNavigation();
    const [chargement, setChargement] = useState(false);

    useEffect(() => {
      const handlerTimeOut = setTimeout(() => {
        setChargement(false);
      }, 2000);
      return () => {
        if (handlerTimeOut) {
          clearTimeout(handlerTimeOut);
        }
      };
    }, [chargement]);

      return (

        <ScrollView>
         <View style={styles.container}>
         {chargement ?(<ActivityIndicator color={'red'} size={70} />):(null)}  

    
    <TouchableOpacity onPress={async ()=>{
      auth?.menageCourantEdit(todo)
      auth?.editionEdit("Oui")
      await AsyncStorage.setItem('TAILLE',todo['tailleMenage'].toString())

       
        navigation.navigate("Identification du ménage")
    
      
    }}
      >
        {todo.surnomRepondant.length>0?(
    <View><Text style={styles.text}>{todo.nomRepondant}  {todo.prenomRepondant}  dit:{todo.surnomRepondant} </Text>
     <Text style={styles.text2}>Tel:<Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.telRepondant} </Text>   
    </Text>
    <Text style={styles.text2}>Numéro concession: <Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.numeroConcession} </Text>  
    </Text>
    {todo.numeroMenage?(<Text style={styles.text2}>Numéro ménage: <Text style={{color:'blue',fontFamily:fonts.Bold}}> {todo.numeroMenage}</Text></Text>
):(null)}
    {todo.nomRepresentantConcession.length>0?(<Text style={styles.text2}>Chef de concession: <Text style={{color:'blue',fontFamily:fonts.Bold}}>{todo.nomRepresentantConcession}  {todo.prenomRepresentantConcession}</Text> 
    </Text>):(null)}
     <View style={{alignItems:'flex-end'}}><AntDesign onLongPress={async ()=>{
       auth?.menageCourantEdit(todo)
       await AsyncStorage.setItem('TAILLE',todo['tailleMenage'].toString())

       navigation.navigate("Identification du ménage")}} style={{}}  color="blue" name="edit" size={30} /></View>
         <View style={{alignItems:'flex-end',marginTop:10}}><AntDesign onPress={async ()=>{ 
          setChargement(true)
   auth?.menageCourantEdit(todo)
   await AsyncStorage.setItem('TAILLE',todo['tailleMenage'].toString())

   
  navigation.navigate("Recapitulatif des données saisies")
  setChargement(false)
  }} style={{}}   color="green" name="caretright" size={30} />
   
  </View>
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
 <View style={{alignItems:'flex-end'}}><AntDesign onPress={async ()=>{ 
   auth?.menageCourantEdit(todo)
   await AsyncStorage.setItem('TAILLE',todo['tailleMenage'].toString())

  navigation.navigate("Identification du ménage")}} style={{}}   color="blue" name="edit" size={30} /></View>
   <View style={{alignItems:'flex-end',marginTop:10}}><AntDesign onPress={async ()=>{ 
   auth?.menageCourantEdit(todo)
   await AsyncStorage.setItem('TAILLE',todo['tailleMenage'].toString())

  navigation.navigate("Recapitulatif des données saisies")}} style={{}}   color="green" name="caretright" size={30} />
  </View>

    </View>
    )}
    
    
    <Text></Text>
    </TouchableOpacity>
            
          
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
    fontFamily:fonts.Bold,
    color:'black'
  }
});

//make this component available to the app
export default MenageItem2;
