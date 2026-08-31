import React, { useEffect } from 'react';
import ListTodo from './List';
import ListTodo2 from './List2';
import ListTodo3 from './List3';
import Search from './Search';
import useAuth from '../../utilities/hook/useAuth';
import { Button } from 'react-native';

const TodoContainer3 = ({navigation}) => {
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
     
      <ListTodo3 />
    </>
  );
};

export default TodoContainer3;
