import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  StyleSheet,
  Text,
  TextInput,
  Button,
} from 'react-native';
import useAuth from '../../utilities/hook/useAuth';
import MenageItem from './ItemMenage';
import Realm from 'realm';
import {getRealmKey2} from '../../utilities/utilities';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

const ListMenage = ({navigation}) => {
  const auth = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [todos2, setTodos2] = useState<any[]>([]);
  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button onPress={() => auth?.logout()} title="DÉCONNEXION" color={COLORS.error} />
      ),
      headerStyle: {backgroundColor: COLORS.surface},
      headerTintColor: COLORS.textPrimary,
      headerTitleStyle: {fontFamily: FONTS.SemiBold},
    });
  }, []);

  useEffect(() => {
    const handlerTimeOut = setTimeout(() => {
      setLoadIng(false);
    }, 1000);
    return () => clearTimeout(handlerTimeOut);
  }, []);

  const getMenage = async () => {
    let menages: any = [];
    let menagesV: any = [];
    let menages2: any = [];
    const key: any = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    let men: any = [];
    let menV: any = [];
    if (!loadIng) {
      menages = realm.objects('menage_enquete');
      menagesV = realm.objects('menage_valide');
      if (menagesV.length > 0) {
        for (let index = 0; index < menagesV.length; index++) {
          menV.push(menagesV[index].code);
        }
      }
      if (menages.length > 0) {
        for (let index = 0; index < menages.length; index++) {
          men.push(menages[index].code);
        }
      }
      if (menages.length > 0 && menagesV.length > 0) {
        menages2 = auth?.localiteCourante['menagePreIdentifies'].filter(
          (el: any) => !men.includes(el.code) && !menV.includes(el.code),
        );
      } else if (menages.length > 0 && menagesV.length == 0) {
        menages2 = auth?.localiteCourante['menagePreIdentifies'].filter(
          (el: any) => !men.includes(el.code),
        );
      } else if (menages.length == 0 && menagesV.length > 0) {
        menages2 = auth?.localiteCourante['menagePreIdentifies'].filter(
          (el: any) => !menV.includes(el.code),
        );
      } else {
        menages2 = auth?.localiteCourante['menagePreIdentifies'];
      }
      setTodos(menages2);
      setTodos2(menages2);
    }
    realm.close();
  };

  useEffect(() => {
    getMenage();
  }, [loadIng]);

  const searchText = (e: any) => {
    let text = e.replace(/\s/g, '').toLowerCase();
    let filteredName = todos2?.filter((item: any) => {
      if (
        item.numeroCoupon.toString().toLowerCase().match(text) ||
        item.telRepondant.toString().toLowerCase().match(text) ||
        item.prenomRepondant.toString().toLowerCase().match(text) ||
        item.nomRepondant.toString().toLowerCase().match(text)
      ) {
        return item;
      }
    });
    if (!text || text === '') {
      setTodos(todos2);
    } else if (!Array.isArray(filteredName) && !filteredName.length) {
      setTodos(todos2);
    } else if (Array.isArray(filteredName)) {
      setTodos(filteredName);
    }
  };

  return (
    <View style={styles.container}>
      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <AntDesign
          name="search1"
          size={18}
          color={COLORS.textMuted}
          style={styles.searchIcon}
        />
        <TextInput
          value={field}
          onChangeText={text => {
            searchText(text);
            setField(text);
          }}
          style={styles.searchInput}
          placeholder="Rechercher par nom ou coupon…"
          placeholderTextColor={COLORS.textMuted}
        />
        {field.length > 0 && (
          <AntDesign
            name="close"
            size={16}
            color={COLORS.textMuted}
            onPress={() => {
              setField('');
              setTodos(todos2);
            }}
          />
        )}
      </View>

      {/* Compteur */}
      {!loadIng && (
        <Text style={styles.counter}>
          {todos?.length || 0} ménage{(todos?.length || 0) > 1 ? 's' : ''} disponible
          {(todos?.length || 0) > 1 ? 's' : ''}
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
          renderItem={({item}) => <MenageItem todo={item} />}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <AntDesign name="inbox" size={48} color={COLORS.border} />
              <Text style={styles.emptyText}>Aucun ménage disponible</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background, padding: SPACING.md},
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
    ...SHADOWS.sm,
  },
  searchIcon: {marginRight: SPACING.sm},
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
  centerLoader: {alignItems: 'center', marginTop: 60},
  loaderText: {
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
  list: {paddingBottom: SPACING.lg},
  emptyBox: {alignItems: 'center', marginTop: 60},
  emptyText: {
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: SPACING.md,
  },
});

export default ListMenage;
