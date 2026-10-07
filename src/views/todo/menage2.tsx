import React, {useCallback, useEffect, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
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
import MenageItem2 from './ItemMenage2';
import Realm from 'realm';
import {getRealmKey2, HOUSEHOLD_LOCAL_STATUSES, HOUSEHOLD_SOURCES} from '../../utilities/utilities';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

let menages2: any = [];

const ListMenage2 = ({navigation}) => {
  const auth = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [todos2, setTodos2] = useState<any[]>([]);
  const [loadIng, setLoadIng] = useState<boolean>(true);
  const [field, setField] = useState('');

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          onPress={() => auth?.logout()}
          title="DÉCONNEXION"
          color={COLORS.error}
        />
      ),
      headerStyle: {backgroundColor: COLORS.surface},
      headerTintColor: COLORS.textPrimary,
      headerTitleStyle: {fontFamily: FONTS.SemiBold},
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoadIng(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const getData = async () => {
    const key: any = await getRealmKey2();
    let menages: any = [];
    let menagesV: any = [];
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    let men: any = [];
    let menV: any = [];
    try {
      menages2 = [];
      menages = realm.objects('menage_enquete');
      menagesV = realm.objects('menage_valide');
      const sentCodes=new Set(Array.from(menagesV).map((item:any)=>String(item.code)))
      const currentIdZdc=String(auth?.localiteCourante?.idZdc || '')
      const currentCodeLocalite=String(auth?.localiteCourante?.codeLocalite || '')
      const locaux=Array.from(realm.objects<any>('menages')).filter(item=>
        (String(item.idZdc || '')===currentIdZdc || String(item.codeLocalite || '')===currentCodeLocalite) &&
        item.statutLocal!==HOUSEHOLD_LOCAL_STATUSES.ENVOYE &&
        !sentCodes.has(String(item.localHouseholdId)),
      ).map(item=>{
        const plain=JSON.parse(JSON.stringify(item))
        return {...plain,code:plain.localHouseholdId,source:HOUSEHOLD_SOURCES.LOCAL,
          tailleMenage:plain.tailleMenagePreIdentifiee}
      })
      if (menages.length > 0 && menagesV.length > 0) {
        for (let index = 0; index < menages.length; index++) {
          men.push(menages[index].code);
        }
        for (let index = 0; index < menagesV.length; index++) {
          menV.push(menagesV[index].code);
        }
        const preIdentifies=Array.isArray(auth?.localiteCourante?.menagePreIdentifies) ? auth.localiteCourante.menagePreIdentifies : []
        menages2 = preIdentifies.filter(
          (el: any) => men.includes(el.code) && !menV.includes(el.code),
        );
      } else if (menages.length > 0 && menagesV.length == 0) {
        for (let index = 0; index < menages.length; index++) {
          men.push(menages[index].code);
        }
        const preIdentifies=Array.isArray(auth?.localiteCourante?.menagePreIdentifies) ? auth.localiteCourante.menagePreIdentifies : []
        menages2 = preIdentifies.filter(
          (el: any) => men.includes(el.code),
        );
      }
      const combined=[...locaux,...menages2]
      setTodos(combined);
      setTodos2(combined);
    } finally {
      realm.close();
    }
  };

  useFocusEffect(useCallback(()=>{
    setLoadIng(false)
    getData()
  },[auth?.localiteCourante]))

  const searchText = (e: any) => {
    let text = e.replace(/\s/g, '').toLowerCase();
    let filteredName = todos2?.filter((item: any) => {
      if (
        String(item.numeroCoupon ?? '').toLowerCase().match(text) ||
        String(item.telRepondant ?? '').toLowerCase().match(text) ||
        String(item.prenomRepondant ?? '').toLowerCase().match(text) ||
        String(item.nomRepondant ?? '').toLowerCase().match(text) ||
        String(item.localHouseholdId ?? '').toLowerCase().match(text)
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
          {todos?.length || 0} ménage{(todos?.length || 0) > 1 ? 's' : ''} enquêté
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
          renderItem={({item}) => <MenageItem2 todo={item} />}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <AntDesign name="inbox" size={48} color={COLORS.border} />
              <Text style={styles.emptyText}>Aucun ménage enquêté trouvé</Text>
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

export default ListMenage2;
