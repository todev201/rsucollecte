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
import MENAGE_DATA from './menages'
import MenageItem from './ItemMenage';
// create a component

import Realm from 'realm';
 
const ListMenage = ({navigation}) => {

  const auth=useAuth()

  const [todos, setTodos] = useState<Todo[]>([]);
  const [todos2, setTodos2] = useState<Todo[]>([]);

  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');
useEffect(()=>{
  navigation.setOptions({headerRight: () => (
    <Button
      onPress={() =>   auth?.logout()}
      title="DECONNEXION"
      color="red"
    />
  )})
},[])
  useEffect(() => {
    const handlerTimeOut = setTimeout(() => {
      setLoadIng(false);
     // console.log("Localité courante ///,kkkkkk/////////// : ",auth?.localiteCourante.menagePreIdentifies[0].numeroCoupon)

    }, 1000);
    return () => {
      if (handlerTimeOut) {
        clearTimeout(handlerTimeOut);
      }
    };
  }, []);

  useEffect(() => {
    let menages:any=[]
    let menagesV:any=[]

    let menages2:any=[]
    let realm = new Realm({path: 'rsucollecte.realm'})
    let men:any=[]
    let menV:any=[]
    if (!loadIng) {
     
      menages= realm.objects("menage_enquete")
      menagesV= realm.objects("menage_valide")

      if(menagesV.length>0){
       // console.log("menage valides")

        for (let index = 0; index < menagesV.length; index++) {
          menV.push(menagesV[index].code)
          
        }

      }

    
      if (menages.length>0) {

       
        for (let index = 0; index < menages.length; index++) {
          men.push(menages[index].code)
          
        }
      //  console.log("menage enqueté",men)
        
      
      //  console.log("Menage enqueté filtré",menages2)

      }


      if(menages.length>0 && menagesV.length>0){
        menages2=auth?.localiteCourante['menagePreIdentifies'].filter(function(el:any){
          return (men.includes(el.code)==false && menV.includes(el.code)==false)
        })

      }

     else if(menages.length>0 && menagesV.length==0){
        menages2=auth?.localiteCourante['menagePreIdentifies'].filter(function(el:any){
          return (men.includes(el.code)==false )
        })

      }

      else if(menages.length==0 && menagesV.length>0){
        menages2=auth?.localiteCourante['menagePreIdentifies'].filter(function(el:any){
          return (menV.includes(el.code)==false )
        })

      }
    
    
      else if(menages.length==0 && menagesV.length==0){
        menages2=auth?.localiteCourante['menagePreIdentifies']
      }
     
    //console.log("Les menages  preidentifiés ==========> ",menages2)
      //console.log("Localité courante ///,kkkkkk/////////// : ",auth?.localiteCourante)
      setTodos(menages2);
      setTodos2(menages2);


      //setTodos(menages)
      //console.log("loc courante=====>",auth?.localiteCourante)
    }
   
    realm.close()
  }, [loadIng]);
  useEffect(() => {
    
      console.log('')
    
  }, [todos]);


  const searchText = (e:any) => {
    let text=e.replace(/\s/g,'').toLowerCase()

   //let text = e.toLowerCase()
    let trucks = todos
    let initial=todos
    let filteredName = trucks?.filter((item:any) => { // search from a full list, and not from a previous search results list
      if(item.numeroCoupon.toString().toLowerCase().match(text)||
         item.telRepondant.toString().toLowerCase().match(text)||
         item.prenomRepondant.toString().toLowerCase().match(text)||
         item.nomRepondant.toString().toLowerCase().match(text)
        
         
         
      
      ){
          return item;
        }

    })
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
        onChangeText={text => {searchText(text),setField(text)}}
        style={[styles2.textInput, styles2.space]}
        placeholder="Entrer le coupon"
        placeholderTextColor={'black'}
      />

      {loadIng ? (
        <ActivityIndicator color={'red'} />
      ) : (
       
     
    
        <FlatList
          data={todos}
          renderItem={({item}) =>
         
          <MenageItem todo={item} />}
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
export default ListMenage;
