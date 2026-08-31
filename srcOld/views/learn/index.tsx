import React, {PropsWithChildren} from 'react';
import {StyleSheet, Text, View} from 'react-native';

type LearningProps = PropsWithChildren<{
  person: {
    name: '',
  };
}>;

const Learning: React.FunctionComponent<LearningProps> = ({person}) => {
  return (
    <View style={styles.boxMain}>
      <View style={styles.boxOne} />
      <View style={styles.boxTwo} />
      <View style={styles.boxTree}>
        <Text>Nom :</Text>
        <Text>{person?.name}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boxMain: {
    flex: 1,
    // flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  boxOne: {
    height: 25,
    width: 25,
    backgroundColor: 'red',
  },
  boxTwo: {
    height: 25,
    width: 25,
    backgroundColor: 'green',
  },
  boxTree: {
    height: 25,
    width: 100,
    backgroundColor: '#fff',
  },
});

export default Learning;

// export const Search = () => {
//   return <View>Search Componant</View>;
// };

// export const Search = () => <View>Search Componant</View>;
