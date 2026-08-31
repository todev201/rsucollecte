//import liraries
import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import todosData from './data';
// create a component
const ListTodo = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setTodos(todosData);
      setLoading(false);
    }, 5000);
  }, []);
  return (
    <View style={styles.container}>
      {loading ? (
        <Text>Veuillez patient ...</Text>
      ) : (
        <FlatList
          data={todos}
          renderItem={({item}) => <TodoItem todo={item} />}
          keyExtractor={item => item.id}
        />
      )}
    </View>
  );
};

const TodoItem = ({todo}) => {
  return (
    <View style={styles.itemContent}>
      <Text>{todo.wording}</Text>
      <Text>{todo.date}</Text>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
    // justifyContent: 'center',
    // alignItems: 'center',
    // backgroundColor: '#2c3e50',
  },
  itemContent: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#dedede',
    paddingBottom: 10,
  },
});

//make this component available to the app
export default ListTodo;
