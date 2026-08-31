

import React, { Component, useEffect, useState } from 'react';
import { View, Text, StyleSheet,FlatList ,Alert,ScrollView, TouchableOpacity, Button } from 'react-native';
import { fonts } from '../fonts';
import useAuth from '../utilities/hook/useAuth';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component'
import AntDesign from 'react-native-vector-icons/AntDesign';
import CheckBox from '@react-native-community/checkbox'
import AsyncStorage from '@react-native-async-storage/async-storage';
import TodoItemError from '../views/todo/itemError';

const ErrorL = ({navigation}) => {
    const auth=useAuth()

    const [todos, setTodos] = useState<any>([]);

useEffect(()=>{
    navigation.setOptions({headerRight: () => (
      <Button
        onPress={() =>   auth?.logout()}
        title="DECONNEXION"

        color="red"
      />
    )})
  
  //setNomprenomEnq(auth?.enqueteurCourant.nomEnqueteur+" "+auth?.enqueteurCourant.prenomEnqueteur)
  //setContactCon(auth?.enqueteurCourant.contactControleur)
  //setNomprenomCon(auth?.enqueteurCourant.nomControleur+ " "+auth?.enqueteurCourant.prenomControleur)
  },[])
     

  useEffect(() => {
   
     
      setTodos(auth?.listErreur);
     // setTodos(localites);


    
  }, []);
      return (
          <ScrollView>
  
            <View style={styles.container}>
              <Text style={styles.tText}>Listing des erreurs lors de l'envoie</Text>
          
            

          <FlatList
          data={todos}
          scrollEnabled={false}
          renderItem={({item}) => <TodoItemError todo={item} />}
        />
  
         
  
  
  <TouchableOpacity 
  
  onPress={()=>{
    auth?.listeErreurEdit([])
  
      navigation.navigate('Recapitulatif des données saisies')
  }}
  style={{backgroundColor:'green',
  borderRadius:5,
  width:'50%',height:50,
  marginBottom:20,
  borderWidth:2,
  marginTop:20,
  borderColor:'black'
  
  }} >
  
  <Text style={styles.tText2}>Retour</Text>
  
  </TouchableOpacity>
            
       
  </View>
          </ScrollView>
        
            
        
      );
    }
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
        tText:{color:'white',textAlign:'center',fontFamily:fonts.SemiBold,width:'90%',fontSize:20,marginBottom:20,marginTop:10},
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

    export default ErrorL;