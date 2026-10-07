import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import useAuth from '../../utilities/hook/useAuth';
import TodoItem from './Item';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS, RADIUS, SPACING} from '../../theme';

const ListTodo = () => {
  const auth = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');

  useEffect(() => {
    setTodos(auth?.enqueteurCourant?.localites ?? []);
    setLoadIng(false);
  }, [auth?.enqueteurCourant]);

  const searchText = (e: any) => {
    let text = e.replace(/\s/g, '').toLowerCase();
    let trucks = todos;
    let filteredName = trucks?.filter((item: any) => {
      if (
        String(item.nomZdc ?? '').toLowerCase().match(text) ||
        String(item.numeroZdc ?? '').toLowerCase().match(text) ||
        String(item.numeroZc ?? '').toLowerCase().match(text) ||
        String(item.nomProvince ?? '').toLowerCase().match(text) ||
        String(item.nomRegion ?? '').toLowerCase().match(text) ||
        String(item.libelleLocalite ?? '').toLowerCase().match(text) ||
        String(item.nomCommune ?? '').toLowerCase().match(text)
      ) {
        return item;
      }
    });
    if (!text || text === '') {
      setTodos(auth?.enqueteurCourant?.localites ?? []);
    } else if (!Array.isArray(filteredName)) {
      setTodos(auth?.enqueteurCourant?.localites ?? []);
    } else if (Array.isArray(filteredName)) {
      setTodos(filteredName);
    }
  };

  return (
    <View style={styles.container}>
      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <AntDesign name="search1" size={18} color={COLORS.textMuted} style={styles.searchIcon} />
        <TextInput
          value={field}
          onChangeText={text => {
            searchText(text);
            setField(text);
          }}
          style={styles.searchInput}
          placeholder="Rechercher une ZD…"
          placeholderTextColor={COLORS.textMuted}
        />
        {field.length > 0 && (
          <AntDesign
            name="close"
            size={16}
            color={COLORS.textMuted}
            onPress={() => {
              setField('');
              setTodos(auth?.enqueteurCourant?.localites ?? []);
            }}
          />
        )}
      </View>

      {/* Compteur */}
      {!loadIng && (
        <Text style={styles.counter}>
          {todos?.length || 0} ZD
        </Text>
      )}

      {loadIng ? (
        <View style={styles.centerLoader}>
          <ActivityIndicator color={COLORS.primary} size="large" />
          <Text style={styles.loaderText}>Chargement…</Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          renderItem={({item}) => <TodoItem todo={item} />}
          keyExtractor={(item, i) => String(item.idZdc || `${item.codeLocalite}-${i}`)}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background, padding: SPACING.md},

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    height: 48,
    marginBottom: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  searchIcon: {marginRight: SPACING.sm},
  searchInput: {
    flex: 1,
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textPrimary,
  },

  // Counter
  counter: {
    fontFamily: FONTS.Medium,
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Loader
  centerLoader: {alignItems: 'center', marginTop: 60},
  loaderText: {
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },

  list: {paddingBottom: SPACING.lg},
});

export default ListTodo;
