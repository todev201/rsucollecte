import React, {useState} from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';

const Search = () => {
  const [field, setField] = useState('');
  return (
    <View>
      <TextInput
        value={field}
        onChangeText={text => setField(text)}
        style={[styles.textInput, styles.space]}
        placeholder="Rechercher ..."
      />
      {/*<TouchableOpacity
        style={styles.btn}
        onPress={() => console.log('event', field)}>
        <Text style={styles.btntxt}>Rechercher</Text>
      </TouchableOpacity>*/}
    </View>
  );
};

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    borderColor: 'blue',
    borderRadius: 3,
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

export default Search;
