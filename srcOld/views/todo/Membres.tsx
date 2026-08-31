//import liraries
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Button,
} from 'react-native';
import Todo from './model';
import TodoItem from './Item';
import TODO_DATA from './data';
import MEMBRE_DATA from './membresData'

import MembreItem from './ItemMembre';
import { fonts } from '../../fonts';
// create a component
import { useFocusEffect } from '@react-navigation/native';

import useAuth from '../../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

 


const ListMembre = ({navigation}) => {
  let section3_2:any=[]
  let section3_1:any=[]
  let section3_2Copy:any=[]
  let section3_1Copy:any=[]
  let membres:any=[]
  const auth=useAuth()
  const [refreshing, setRefreshing] = useState(false);

  const [todos, setTodos] = useState<Todo[]>([]);
  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');
  const data:any=[]


  const onRefresh = () => {
    // Effectuez les actions de rafraîchissement ici
    // Par exemple, appelez une API ou mettez à jour des données
    // Vous pouvez utiliser setState, redux, ou tout autre moyen de mise à jour des données
    reload()
  
    // Mettez à jour l'état de rafraîchissement
    setRefreshing(true);
  
    // Une fois les actions de rafraîchissement terminées, réinitialisez l'état de rafraîchissement
   setTimeout(()=>{
    setRefreshing(false);

   },2000)
  };

useEffect(()=>{
  navigation.setOptions({headerRight: () => (
    <View style={{flexDirection:'row'}}>

    {auth?.edition=="Oui"? (<View style={{marginRight:30}}>
      <AntDesign onPress={()=>{ 
       
      navigation.navigate("Recapitulatif des données saisies")}} style={{}}   color="green" name="caretright" size={30} />
      </View>):(null)}
      <Button
          onPress={() =>{  
          
            
            auth?.logout()}}
          title="DECONNEXION"
          color="red"
        />
        </View>
  )})
},[])

  const reload=()=>{
    console.log('reload')
  
    let realm = new Realm({path: 'rsucollecte.realm'})
    section3_1= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
    section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
  //  console.log("tete",auth?.menageCourant.code)
    for (let index = 0; index < section3_1.length; index++) {
      section3_1Copy.push(JSON.parse(JSON.stringify(section3_1[index])))   
  }
  for (let index = 0; index < section3_2.length; index++) {
      section3_2Copy.push(JSON.parse(JSON.stringify(section3_2[index])))
      
  }
for (let i = 0; i < section3_1Copy.length; i++) {
  for (let j = 0; j < section3_2Copy.length; j++) {

      if((section3_1Copy[i]['numeroMenage']==section3_2Copy[j]['numeroMenage']) &&(section3_1Copy[i]['numeroOrdre']==section3_2Copy[j]['numeroOrdre'])){
          membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})
      } 
      //membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})

  }
  
}
//console.log("les membres :",membres)
    setTodos(membres);
    realm.close()
  }

  useEffect(() => {
    const handlerTimeOut = setTimeout(() => {
      setLoadIng(false);
    }, 2000);
    return () => {
      if (handlerTimeOut) {
        clearTimeout(handlerTimeOut);
      }
    };
  }, []);

  /*useFocusEffect(
    React.useCallback(() => {
      setTodos([])
      reload()
     
    
      return () => {};
                     
    }, []));*/

  /*useEffect(() => {
   /* if (!loadIng) {

      let realm = new Realm({path: 'rsucollecte.realm'})
      section3_1= realm.objects("section3_1").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
      section3_2= realm.objects("section3_2").filtered(`numeroMenage=='${auth?.menageCourant.code}'`)

      for (let index = 0; index < section3_1.length; index++) {
        section3_1Copy.push(JSON.parse(JSON.stringify(section3_1[index])))
        
    }
    for (let index = 0; index < section3_2.length; index++) {
        section3_2Copy.push(JSON.parse(JSON.stringify(section3_2[index])))
        
    }

    

for (let i = 0; i < section3_1Copy.length; i++) {
    for (let j = 0; j < section3_2Copy.length; j++) {

        if((section3_1Copy[i]['numeroMenage']==section3_2Copy[j]['numeroMenage']) &&(section3_1Copy[i]['numeroOrdre']==section3_2Copy[j]['numeroOrdre'])){
            membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})
        }

      //  membres.push({key:i,partie1:section3_1Copy[i],partie2:section3_2Copy[j]})

       
        
    }
    
}
      for (let index = 1; index < auth?.section3.length; index++) {
       data.push(auth?.section3[index]);
        
      }

      setTodos(membres);
      realm.close()

     /// console.log("Les membres du ménage courant",membres)
    }
    
  }, [loadIng]);*/


  useEffect(() => {
    
     reload()
    
  }, []);


  const searchText = (e:any) => {
    let text=e.replace(/\s/g,'').toLowerCase()

   //let text = e.toLowerCase()
    let trucks = todos
    let initial=todos
    let filteredName = trucks?.filter((item:any) => { // search from a full list, and not from a previous search results list
      if(item['partie1'].prenom.toString().toLowerCase().match(text)){
          return item;
        }

    })
    if (!text || text === '') {
      setTodos(data)
    } else if (!Array.isArray(filteredName) && !filteredName.length ) {
      // set no data flag to true so as to render flatlist conditionally
      setTodos(data)
    } else if (Array.isArray(filteredName)) {
      setTodos(filteredName)
    }
  }


  return (
<ScrollView  >
   
   
    <View style={styles.container}>
      
        <TouchableOpacity 

        onPress={async ()=>{
          auth?.numeroOrdreCourantNull()
          await AsyncStorage.setItem("wuri", '');
          navigation.navigate('Membres du ménage (1/2)')
        }}
        style={{backgroundColor: '#4169e1',
        borderWidth:1,borderRadius:5,height:60,marginTop:5}}
        >

            <Text style={{textAlign:'center',color:'white',fontFamily:fonts.Bold,fontSize:20,paddingTop:10}}>Ajouter un nouveau membre</Text>
        </TouchableOpacity>
        <TouchableOpacity 
        onPress={()=>{navigation.navigate('Logement,eau et assainissement')}}
        style={{backgroundColor: '#4169e1',borderWidth:1,borderRadius:5,height:60,marginTop:20,marginBottom:10}}
        >

            <Text style={{textAlign:'center',color:'white',fontFamily:fonts.Bold,fontSize:20,paddingTop:10}}>Section suivante</Text>
        </TouchableOpacity>
       
        <View style={{alignItems:'flex-end',paddingBottom:5,backgroundColor:'#f5fffa',paddingRight:10}}>
             <TouchableOpacity   onPress={()=>{
               reload()

             
             }}>
             <AntDesign 
            
              
            color="black" name="retweet" size={30} />
             </TouchableOpacity>
             

              </View>

       <TextInput
        value={field}
        onChangeText={text => {searchText(text),setField(text)}}
        style={[styles2.textInput, styles2.space]}
        placeholder="Entrer prenom"
        placeholderTextColor={'black'}
      />

      {loadIng ? (
        <ActivityIndicator color={'red'} />
      ) : (
       
     
    
        <FlatList
        scrollEnabled={false} 
          data={todos}
          renderItem={({item}) => <MembreItem todo={item} />}
        />
      )
      }
    </View>
    </ScrollView>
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
export default ListMembre;
