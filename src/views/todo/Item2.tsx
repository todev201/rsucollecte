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
const TodoItem2 = ({todo}: TodoItemProps) => {
  const navigation = useNavigation();

const auth=useAuth()


  return (
    <ScrollView>
      <View style={styles.container}>
      <TouchableOpacity onPress={()=>{
        auth?.localiteCouranteEdit(todo)
        
        navigation.navigate('Ménages Pré-identifiés et enquetés')}}>
       <Text style={styles.text}>{todo.libelleLocalite}</Text>
     <Text style={styles.text2}>Region:{todo.nomRegion}  Province:{todo.nomProvince}  Commune:{todo.nomCommune}  </Text>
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
    fontSize:16,
    color:'black'
  }
});

//make this component available to the app
export default TodoItem2;
