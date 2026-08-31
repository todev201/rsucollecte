import React, { useEffect } from 'react';
import { Button } from 'react-native';
import ListTodo from './List';
import ListTodo2 from './List2';
import Search from './Search';
import useAuth from '../../utilities/hook/useAuth';

const TodoContainer2 = ({navigation}) => {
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
     
      <ListTodo2 />
    </>
  );
};

export default TodoContainer2;
