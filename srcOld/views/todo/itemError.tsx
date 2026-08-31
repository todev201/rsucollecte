//import liraries
import React, {PropsWithChildren, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity} from 'react-native';
import Todo from './model';
import { useNavigation } from '@react-navigation/native';
import { fonts } from '../../fonts';
import useAuth from '../../utilities/hook/useAuth';

// create a component
type TodoItemProps = PropsWithChildren<{
  todo: any;
  
}>;
const TodoItemError = ({todo}: TodoItemProps) => {
  const navigation = useNavigation();

const auth=useAuth()


  return (
    <ScrollView>
      <View style={styles.container}>
   
       <Text style={styles.text}>{todo.nomSection}</Text>
     <Text style={styles.text2}>  Variable:{todo.variable }</Text>
     <Text style={styles.text2}>  Message d'erreur: <Text style={{color:'red',fontFamily:fonts.Bold}}>{todo.message}</Text></Text>
     <Text></Text>
    
      
    </View>
    </ScrollView>
    
  );
 
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation: 1,
    marginBottom:10,
    marginTop:10,

    backgroundColor:'#f8f8ff',
   
   borderBottomWidth:1,
   borderColor:'black',
   borderWidth:2,
   borderRadius:5,
    
   
  },
  text:{
    textAlign:'center',
    fontSize:18,
    fontFamily:fonts.Bold,
    color:'black'
  },
  text2:{
   
    fontSize:16,
    color:'black',
    marginBottom:10,
    marginTop:20
  }
});

//make this component available to the app
export default TodoItemError;
