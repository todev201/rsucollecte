import React, { useEffect } from 'react';
import ListTodo from './List';
import Search from './Search';
import useAuth from '../../utilities/hook/useAuth';
import { Button } from 'react-native';
const TodoContainer = ({navigation}) => {
  const auth = useAuth();
  useEffect(()=>{
    navigation.setOptions({headerRight: () => (
      <Button
        onPress={() =>   auth?.logout()}
        color='red'
        title="DECONNEXION"
      
      />
    )})
  },[])
  return (
    <>
     
      <ListTodo />
    </>
  );
};

export default TodoContainer;
