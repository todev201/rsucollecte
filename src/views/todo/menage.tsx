import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../../utilities/hook/useAuth';
import {generateLocalHouseholdId, getRealmKey2, HOUSEHOLD_LOCAL_STATUSES, HOUSEHOLD_SOURCES} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';
import MenageItem from './ItemMenage';

const ListMenage = ({navigation}) => {
  const auth = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [todos2, setTodos2] = useState<any[]>([]);
  const [loadIng, setLoadIng] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const creationLock = useRef(false);
  const [field, setField] = useState('');
  const codeLocalite = auth?.localiteCourante?.codeLocalite;
  const idZdc = String(auth?.localiteCourante?.idZdc ?? '').trim();
  const numeroZdc = String(auth?.localiteCourante?.numeroZdc ?? '').trim();
  const numeroZc = String(auth?.localiteCourante?.numeroZc ?? '').trim();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button onPress={() => auth?.logout()} title="DÉCONNEXION" color={COLORS.error} />,
      headerStyle: {backgroundColor: COLORS.surface}, headerTintColor: COLORS.textPrimary,
      headerTitleStyle: {fontFamily: FONTS.SemiBold},
    });
  }, [auth, navigation]);

  const getMenage = useCallback(async () => {
    if (!codeLocalite) {
      setTodos([]); setTodos2([]); setLoadIng(false); return;
    }
    let realm: Realm | undefined;
    try {
      const key: any = await getRealmKey2();
      realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
      const enqueteCodes = Array.from(realm.objects<any>('menage_enquete')).map(item => item.code);
      const valideCodes = Array.from(realm.objects<any>('menage_valide')).map(item => item.code);
      const indisponibles = new Set([...enqueteCodes, ...valideCodes]);
      const locaux = (idZdc
        ? Array.from(realm.objects<any>('menages').filtered('idZdc == $0', idZdc).sorted('dateCreation', true))
        : []).map(item => {
        const plain = JSON.parse(JSON.stringify(item));
        return {...plain, code: plain.localHouseholdId, source: HOUSEHOLD_SOURCES.LOCAL, tailleMenage: plain.tailleMenagePreIdentifiee};
      });
      const liensServeur = new Set(locaux.map(item => item.serverHouseholdId).filter(Boolean));
      const preIdentifies = Array.isArray(auth?.localiteCourante?.menagePreIdentifies) ? auth.localiteCourante.menagePreIdentifies : [];
      const serveur = preIdentifies
        .filter((item: any) => !indisponibles.has(item.code) && !liensServeur.has(item.code))
        .map((item: any) => ({...item, source: HOUSEHOLD_SOURCES.SERVEUR}));
      const resultat = [...locaux, ...serveur];
      setTodos(resultat); setTodos2(resultat);
    } catch (error) {
      console.error('Chargement des ménages impossible', error);
      Alert.alert('Erreur', 'Impossible de charger les ménages de cette localité.');
    } finally { realm?.close(); setLoadIng(false); }
  }, [auth?.localiteCourante, codeLocalite, idZdc]);

  useFocusEffect(useCallback(() => { setLoadIng(true); getMenage(); }, [getMenage]));

  const createLocalHousehold = async () => {
    if (creationLock.current) return;
    if (!codeLocalite || !idZdc) {
      Alert.alert('ZD requise', 'Sélectionnez une ZD valide avant de créer un ménage.'); return;
    }
    creationLock.current = true;
    setIsCreating(true);
    let realm: Realm | undefined;
    try {
      const key: any = await getRealmKey2();
      realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
      const now = new Date().toISOString();
      const localHouseholdId = generateLocalHouseholdId();
      const menage = {
        localHouseholdId, codeLocalite, idZdc, numeroZdc, numeroZc,
        source: HOUSEHOLD_SOURCES.LOCAL,
        statutLocal: HOUSEHOLD_LOCAL_STATUSES.BROUILLON, dateCreation: now,
        serverHouseholdId: null, numeroConcession: null, numeroMenage: null,
        nomRepondant: '', prenomRepondant: '', surnomRepondant: '', telRepondant: '',
        tailleMenagePreIdentifiee: null, numeroCoupon: null,
        dateDerniereModification: now, erreurSynchronisation: null,
      };
      realm.write(() => { realm?.create('menages', menage); });
      auth?.menageCourantEdit({...menage, code: localHouseholdId});
      realm.close();
      realm = undefined;
      setField('');
      await getMenage();
    } catch (error) {
      console.error('Création du ménage local impossible', error);
      Alert.alert('Erreur', 'Le ménage local n’a pas pu être créé.');
    } finally {
      realm?.close();
      creationLock.current = false;
      setIsCreating(false);
    }
  };

  const searchText = (value: string) => {
    const text = value.replace(/\s/g, '').toLowerCase();
    if (!text) { setTodos(todos2); return; }
    setTodos(todos2.filter(item => [item.numeroCoupon, item.telRepondant, item.prenomRepondant, item.nomRepondant, item.localHouseholdId, item.statutLocal]
      .map(valueToSearch => String(valueToSearch ?? '').replace(/\s/g, '').toLowerCase())
      .some(valueToSearch => valueToSearch.includes(text))));
  };

  return <View style={styles.container}>
    <TouchableOpacity style={[styles.createButton, isCreating && styles.createButtonDisabled]} disabled={isCreating} activeOpacity={0.8} onPress={createLocalHousehold}>
      {isCreating ? <ActivityIndicator color={COLORS.white} size="small" /> : <AntDesign name="plus" size={18} color={COLORS.white} />}
      <Text style={styles.createButtonText}>{isCreating ? 'Création…' : 'Nouveau ménage'}</Text>
    </TouchableOpacity>
    <View style={styles.searchBar}>
      <AntDesign name="search1" size={18} color={COLORS.textMuted} style={styles.searchIcon} />
      <TextInput value={field} onChangeText={text => { searchText(text); setField(text); }} style={styles.searchInput} placeholder="Rechercher par nom, coupon ou identifiant…" placeholderTextColor={COLORS.textMuted} />
      {field.length > 0 && <AntDesign name="close" size={16} color={COLORS.textMuted} onPress={() => { setField(''); setTodos(todos2); }} />}
    </View>
    {!loadIng && <Text style={styles.counter}>{todos.length} ménage{todos.length > 1 ? 's' : ''} disponible{todos.length > 1 ? 's' : ''}</Text>}
    {loadIng ? <View style={styles.centerLoader}><ActivityIndicator color={COLORS.primary} size="large" /><Text style={styles.loaderText}>Chargement…</Text></View> :
      <FlatList data={todos} renderItem={({item}) => <MenageItem todo={item} />} keyExtractor={(item, index) => String(item.localHouseholdId || item.code || index)} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={styles.emptyBox}><AntDesign name="inbox" size={48} color={COLORS.border} /><Text style={styles.emptyText}>Aucun ménage disponible</Text></View>} />}
  </View>;
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background, padding: SPACING.md},
  createButton: {height: 48, borderRadius: RADIUS.sm, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginBottom: SPACING.sm, ...SHADOWS.sm},
  createButtonDisabled: {opacity: 0.65},
  createButtonText: {color: COLORS.white, fontFamily: FONTS.SemiBold, fontSize: 14, marginLeft: SPACING.sm},
  searchBar: {flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADIUS.sm, paddingHorizontal: SPACING.sm, height: 48, marginBottom: SPACING.sm, borderWidth: 1.5, borderColor: COLORS.border, ...SHADOWS.sm},
  searchIcon: {marginRight: SPACING.sm}, searchInput: {flex: 1, fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textPrimary},
  counter: {fontFamily: FONTS.Medium, fontSize: 12, color: COLORS.textMuted, marginBottom: SPACING.sm, textTransform: 'uppercase', letterSpacing: 0.5},
  centerLoader: {alignItems: 'center', marginTop: 60}, loaderText: {fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textMuted, marginTop: SPACING.sm},
  list: {paddingBottom: SPACING.lg}, emptyBox: {alignItems: 'center', marginTop: 60}, emptyText: {fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textMuted, marginTop: SPACING.md},
});
export default ListMenage;
