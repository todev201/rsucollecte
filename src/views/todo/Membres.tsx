import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Button,
  ScrollView,
  Alert,
} from 'react-native';
import useAuth from '../../utilities/hook/useAuth';
import MembreItem from './ItemMembre';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRealmKey2} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';
import {useFocusEffect} from '@react-navigation/native';
import {validateHouseholdMembers} from '../../utilities/householdMembers';

const ListMembre = ({navigation}) => {
  let section3_2: any = [];
  let section3_1: any = [];
  let section3_2Copy: any = [];
  let section3_1Copy: any = [];
  let membres: any = [];
  const auth = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [todos, setTodos] = useState<any[]>([]);
  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {auth?.edition == 'Oui' && (
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => navigation.navigate('Recapitulatif des données saisies')}>
              <AntDesign name="caretright" size={20} color={COLORS.accent} />
              <Text style={styles.headerBtnText}>Résumé</Text>
            </TouchableOpacity>
          )}
          <Button
            onPress={() => auth?.logout()}
            title="DÉCONNEXION"
            color={COLORS.error}
          />
        </View>
      ),
      headerStyle: {backgroundColor: COLORS.surface},
      headerTintColor: COLORS.textPrimary,
      headerTitleStyle: {fontFamily: FONTS.SemiBold},
    });
  }, []);

  const reload = async () => {
    section3_1Copy = [];
    section3_2Copy = [];
    membres = [];
    const key: any = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    section3_1 = realm
      .objects('section3_1')
      .filtered(`numeroMenage=='${auth?.menageCourant.code}'`);
    section3_2 = realm
      .objects('section3_2')
      .filtered(`numeroMenage=='${auth?.menageCourant.code}'`);
    for (let index = 0; index < section3_1.length; index++) {
      section3_1Copy.push(JSON.parse(JSON.stringify(section3_1[index])));
    }
    for (let index = 0; index < section3_2.length; index++) {
      section3_2Copy.push(JSON.parse(JSON.stringify(section3_2[index])));
    }
    for (let i = 0; i < section3_1Copy.length; i++) {
      for (let j = 0; j < section3_2Copy.length; j++) {
        if (
          section3_1Copy[i]['numeroMenage'] == section3_2Copy[j]['numeroMenage'] &&
          section3_1Copy[i]['numeroOrdre'] == section3_2Copy[j]['numeroOrdre']
        ) {
          membres.push({key: i, partie1: section3_1Copy[i], partie2: section3_2Copy[j]});
        }
      }
    }
    setTodos(membres);
    realm.close();
  };

  useEffect(() => {
    const handlerTimeOut = setTimeout(() => {
      setLoadIng(false);
    }, 500);
    return () => clearTimeout(handlerTimeOut);
  }, []);

  // Auto-refresh à chaque fois que l'écran devient actif
  useFocusEffect(
    useCallback(() => {
      reload();
    }, []),
  );

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.scroll}>
      {/* Boutons d'action */}
      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={async () => {
          auth?.numeroOrdreCourantNull();
          await AsyncStorage.setItem('wuri', '');
          navigation.navigate('Membres du ménage (1/2)');
        }}
        activeOpacity={0.85}>
        <FontAwesome name="user-plus" size={18} color={COLORS.white} style={{marginRight: 8}} />
        <Text style={styles.primaryBtnText}>Ajouter un nouveau membre</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={async () => {
          const validation = await validateHouseholdMembers(
            String(auth?.menageCourant?.code ?? ''),
          );
          if (!validation.valid) {
            Alert.alert('Membres incomplets', validation.errors.join('\n'));
            await reload();
            return;
          }
          navigation.navigate('Logement,eau et assainissement');
        }}
        activeOpacity={0.85}>
        <AntDesign name="arrowright" size={18} color={COLORS.primary} style={{marginRight: 8}} />
        <Text style={styles.secondaryBtnText}>Terminer la saisie des membres</Text>
      </TouchableOpacity>

      {/* Barre de rafraîchissement */}
      <TouchableOpacity style={styles.refreshRow} onPress={reload}>
        <AntDesign name="reload1" size={16} color={COLORS.primary} />
        <Text style={styles.refreshText}>Actualiser la liste</Text>
      </TouchableOpacity>

      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <AntDesign name="search1" size={16} color={COLORS.textMuted} style={{marginRight: 8}} />
        <TextInput
          value={field}
          onChangeText={text => setField(text)}
          style={styles.searchInput}
          placeholder="Rechercher par prénom…"
          placeholderTextColor={COLORS.textMuted}
        />
      </View>

      {/* Compteur */}
      <Text style={styles.counter}>
        {todos?.length || 0} membre{(todos?.length || 0) > 1 ? 's' : ''} enregistré
        {(todos?.length || 0) > 1 ? 's' : ''}
      </Text>

      {loadIng ? (
        <View style={styles.centerLoader}>
          <ActivityIndicator color={COLORS.primary} size="large" />
          <Text style={styles.loaderText}>Chargement…</Text>
        </View>
      ) : (
        <FlatList
          scrollEnabled={false}
          data={todos.filter((item: any) =>
            field.length === 0
              ? true
              : item['partie1'].prenom
                  .toLowerCase()
                  .includes(field.toLowerCase()),
          )}
          renderItem={({item}) => <MembreItem todo={item} onDeleted={reload} />}
          keyExtractor={(_, i) => i.toString()}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <AntDesign name="team" size={48} color={COLORS.border} />
              <Text style={styles.emptyText}>Aucun membre enregistré</Text>
            </View>
          }
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: COLORS.background},
  scroll: {padding: SPACING.md, paddingBottom: SPACING.xxl},

  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    height: 52,
    marginBottom: SPACING.sm,
    ...SHADOWS.md,
  },
  primaryBtnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.white,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primaryFaded,
    borderRadius: RADIUS.sm,
    height: 48,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    marginBottom: SPACING.md,
  },
  secondaryBtnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.primary,
  },
  refreshRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  refreshText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: COLORS.primary,
    marginLeft: 6,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    height: 44,
    marginBottom: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  counter: {
    fontFamily: FONTS.Medium,
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  centerLoader: {alignItems: 'center', marginTop: 40},
  loaderText: {
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
  emptyBox: {alignItems: 'center', marginTop: 40},
  emptyText: {
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: SPACING.md,
  },
  headerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.sm,
    backgroundColor: COLORS.accentLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  headerBtnText: {
    fontFamily: FONTS.Medium,
    fontSize: 12,
    color: COLORS.accent,
    marginLeft: 4,
  },
});

export default ListMembre;
