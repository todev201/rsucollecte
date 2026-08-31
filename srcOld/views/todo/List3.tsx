//import liraries
import React, {useEffect, useState} from 'react';
import useAuth from '../../utilities/hook/useAuth';

import {
  ActivityIndicator,
  FlatList,
  View,
  StyleSheet,
  Text,
  TextInput,
  Button,
} from 'react-native';
import Todo from './model';
import TodoItem from './Item';
import TODO_DATA from './data';
import TodoItem3 from './Item3';
import AsyncStorage from '@react-native-async-storage/async-storage';
// create a component


 
const ListTodo3 = () => {
  const auth=useAuth()
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todos2, setTodos2] = useState<Todo[]>([]);

  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');


  useEffect(() => {
    const handlerTimeOut = setTimeout(() => {
      setLoadIng(false);
    }, 1000);
    return () => {
      if (handlerTimeOut) {
        clearTimeout(handlerTimeOut);
      }
    };
  }, [field]);


  const filtrage=async ()=>{
   

    const datav:any = await AsyncStorage.getItem('localitesValide');
   
    if(datav!==null){
      let datasv:any=JSON.parse(datav)
      let tab=auth?.enqueteurCourant['localites'].filter(function(el:any){
        return datasv.includes(el.codeLocalite)==true 
      })
  
      setTodos(tab)
      setTodos2(tab)

    }
    else {
      setTodos([])
      setTodos2([])
    }
   

  }

  useEffect(() => {
    if (!loadIng) {

      filtrage()
      //console.log("dsgdhfghfg",auth?.enqueteurCourant)
     // setTodos(auth?.enqueteurCourant['localites']);

    }
  }, [loadIng]);
  useEffect(() => {
    
      console.log('')
    
  }, [todos]);


  const searchText = (e:any) => {
    //console.log("######################### locCourantecccc",auth?.enqueteurCourant['localites'])

    let text=e.replace(/\s/g,'').toLowerCase()

   //let text = e.toLowerCase()
   
    let trucks = todos
    let initial=todos
    let filteredName = trucks?.filter((item:any) => { // search from a full list, and not from a previous search results list
      if(item.nomProvince.toLowerCase().match(text) ||
         item.nomRegion.toLowerCase().match(text)||
         item.libelleLocalite.toLowerCase().match(text) || 
         item.nomCommune.toLowerCase().match(text)){
          return item;
        }

    })
   // console.log("les totos",filteredName)
    if (!text || text === '') {
      setTodos(todos2);
    } else if (!Array.isArray(filteredName) && !filteredName.length ) {
      // set no data flag to true so as to render flatlist conditionally
      setTodos(todos2);
    } else if (Array.isArray(filteredName)) {
      setTodos(filteredName)
    }
  }


  return (

   
   
    <View style={styles.container}>
       <TextInput
        value={field}
        onChangeText={text => {
          searchText(text)
          setField(text)}}
        style={[styles2.textInput, styles2.space]}
        placeholder="Rechercher ..."
        placeholderTextColor={'black'}
      />

      {loadIng ? (
        <ActivityIndicator color={'red'} />
      ) : (
       
     
    
        <FlatList
          data={todos}
          renderItem={({item}) => <TodoItem3 todo={item} />}
        />
      )
      }
    </View>
  );
};

//loadIng
// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
  },
});

const styles2 = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    borderColor: 'blue',
    borderRadius: 3,
    color:'black'
  },
  space: {marginTop: 1, marginBottom: 5,height:40},
  btn: {
    paddingBottom: 10,
    paddingTop: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'white',
    backgroundColor:'blue'
  },
  btntxt: {textAlign: 'center',color:'white'},
  boxtxt: {
    backgroundColor: 'red',
  },
  boxinput: {
    backgroundColor: 'blue',
  },
});

//make this component available to the app
export default ListTodo3;
