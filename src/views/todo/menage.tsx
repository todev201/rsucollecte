import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ActivityIndicator, Alert, Button, FlatList, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../../utilities/hook/useAuth';
import {generateLocalHouseholdId, getRealmKey2, HOUSEHOLD_LOCAL_STATUSES, HOUSEHOLD_SOURCES} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';
import MenageItem from './ItemMenage';
import {SelectList} from 'react-native-dropdown-select-list';
import {generateLocalConcessionId, nextDocumentaryNumber} from '../../utilities/householdIdentification';

const habitationStatuses = [
  {key: '1#Habité', value: 'Habité'},
  {key: '2#Non habité', value: 'Non habité'},
];

const ListMenage = ({navigation}) => {
  const auth = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [todos2, setTodos2] = useState<any[]>([]);
  const [loadIng, setLoadIng] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [concessions, setConcessions] = useState<any[]>([]);
  const [concessionModalVisible, setConcessionModalVisible] = useState(false);
  const [statutHabitation, setStatutHabitation] = useState('');
  const [situationGeographique, setSituationGeographique] = useState('');
  const [pendingLegacyHousehold, setPendingLegacyHousehold] = useState<any>(null);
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
      const concessionsZd = idZdc
        ? Array.from(realm.objects<any>('concessions').filtered('idZdc == $0', idZdc).sorted('numeroConcession'))
            .map(item => JSON.parse(JSON.stringify(item)))
        : [];
      setConcessions(concessionsZd);
      setTodos(resultat); setTodos2(resultat);
    } catch (error) {
      console.error('Chargement des ménages impossible', error);
      Alert.alert('Erreur', 'Impossible de charger les ménages de cette localité.');
    } finally { realm?.close(); setLoadIng(false); }
  }, [auth?.localiteCourante, codeLocalite, idZdc]);

  useFocusEffect(useCallback(() => { setLoadIng(true); getMenage(); }, [getMenage]));

  const createLocalHousehold = async (concession: any) => {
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
      const householdNumbers = Array.from(realm.objects<any>('menages').filtered('localConcessionId == $0', concession.localConcessionId))
        .map(item => item.numeroMenage);
      const numeroMenage = nextDocumentaryNumber(householdNumbers);
      const menage = {
        localHouseholdId, codeLocalite, idZdc, numeroZdc, numeroZc,
        source: HOUSEHOLD_SOURCES.LOCAL,
        statutLocal: HOUSEHOLD_LOCAL_STATUSES.BROUILLON, dateCreation: now,
        serverHouseholdId: null,
        numeroConcession: Number(concession.numeroConcession),
        numeroMenage,
        localConcessionId: String(concession.localConcessionId),
        numeroEnregistrement: null,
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
      navigation.navigate("Date et heure de début d'enrégistrement");
    } catch (error) {
      console.error('Création du ménage local impossible', error);
      Alert.alert('Erreur', 'Le ménage local n’a pas pu être créé.');
    } finally {
      realm?.close();
      creationLock.current = false;
      setIsCreating(false);
    }
  };

  const createConcession = async () => {
    if (creationLock.current) return;
    if (!statutHabitation || situationGeographique.trim().length < 2) {
      Alert.alert('Informations requises', 'Renseignez le statut et la description de la concession.');
      return;
    }
    creationLock.current = true;
    setIsCreating(true);
    let realm: Realm | undefined;
    try {
      const key: any = await getRealmKey2();
      realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
      const existingNumbers = Array.from(realm.objects<any>('concessions').filtered('idZdc == $0', idZdc))
        .map(item => item.numeroConcession);
      const now = new Date().toISOString();
      const concession = {
        localConcessionId: generateLocalConcessionId(),
        idZdc,
        numeroZdc: numeroZdc || null,
        codeLocalite: String(codeLocalite),
        numeroConcession: nextDocumentaryNumber(existingNumbers),
        statutHabitation,
        situationGeographique: situationGeographique.trim(),
        dateCreation: now,
        dateDerniereModification: now,
      };
      realm.write(() => realm?.create('concessions', concession));
      realm.close(); realm = undefined;
      setConcessionModalVisible(false);
      setStatutHabitation('');
      setSituationGeographique('');
      await getMenage();
      if (statutHabitation.startsWith('2#')) {
        Alert.alert('Concession enregistrée', 'La concession est non habitée. Aucun ménage ni membre ne sera créé.');
      } else if (pendingLegacyHousehold) {
        creationLock.current = false;
        setIsCreating(false);
        await assignLegacyHousehold(pendingLegacyHousehold, concession);
      } else {
        creationLock.current = false;
        setIsCreating(false);
        await createLocalHousehold(concession);
      }
    } catch (error) {
      console.error('Création de la concession impossible', error);
      Alert.alert('Erreur', 'La concession n’a pas pu être créée.');
    } finally {
      realm?.close();
      creationLock.current = false;
      setIsCreating(false);
    }
  };

  const assignLegacyHousehold = async (household:any, concession:any) => {
    if (String(concession.statutHabitation).startsWith('2#')) {
      Alert.alert('Concession non habitée','Un ménage ne peut pas être ajouté à cette concession.');
      return;
    }
    let realm:Realm|undefined;
    try {
      const key:any=await getRealmKey2();
      realm=new Realm({path:'rsucollecte.realm',encryptionKey:new Uint8Array(key)});
      const stored=realm.objectForPrimaryKey<any>('menages',String(household.localHouseholdId));
      if(!stored) throw new Error('Ancien ménage introuvable');
      const used=Array.from(realm.objects<any>('menages').filtered('localConcessionId == $0',concession.localConcessionId)).map(item=>item.numeroMenage);
      realm.write(()=>{
        stored.localConcessionId=String(concession.localConcessionId);
        stored.numeroConcession=Number(concession.numeroConcession);
        stored.numeroMenage=nextDocumentaryNumber(used);
        stored.dateDerniereModification=new Date().toISOString();
      });
      const refreshed=JSON.parse(JSON.stringify(stored));
      auth?.menageCourantEdit({...refreshed,code:refreshed.localHouseholdId,tailleMenage:refreshed.tailleMenagePreIdentifiee});
      setPendingLegacyHousehold(null);
      setConcessionModalVisible(false);
      navigation.navigate("Date et heure de début d'enrégistrement");
    } catch(error) {
      console.error('Association concession impossible',error);
      Alert.alert('Erreur','Le ménage n’a pas pu être associé à la concession.');
    } finally { realm?.close(); }
  };

  const searchText = (value: string) => {
    const text = value.replace(/\s/g, '').toLowerCase();
    if (!text) { setTodos(todos2); return; }
    setTodos(todos2.filter(item => [item.numeroCoupon, item.telRepondant, item.prenomRepondant, item.nomRepondant, item.localHouseholdId, item.statutLocal]
      .map(valueToSearch => String(valueToSearch ?? '').replace(/\s/g, '').toLowerCase())
      .some(valueToSearch => valueToSearch.includes(text))));
  };

  return <View style={styles.container}>
    <TouchableOpacity style={[styles.createButton, isCreating && styles.createButtonDisabled]} disabled={isCreating} activeOpacity={0.8} onPress={() => {setPendingLegacyHousehold(null);setConcessionModalVisible(true)}}>
      {isCreating ? <ActivityIndicator color={COLORS.white} size="small" /> : <AntDesign name="plus" size={18} color={COLORS.white} />}
      <Text style={styles.createButtonText}>{isCreating ? 'Création…' : 'Nouvelle concession'}</Text>
    </TouchableOpacity>
    {concessions.length > 0 && <View style={styles.concessionsBox}>
      <Text style={styles.sectionTitle}>Concessions de la ZD</Text>
      {concessions.map(concession => <View key={concession.localConcessionId} style={styles.concessionCard}>
        <View style={styles.concessionInfo}>
          <Text style={styles.concessionTitle}>Concession {concession.numeroConcession}</Text>
          <Text style={styles.concessionMeta}>{String(concession.statutHabitation).split('#')[1] || concession.statutHabitation}</Text>
          <Text style={styles.concessionDescription}>{concession.situationGeographique || 'Sans description'}</Text>
        </View>
        {String(concession.statutHabitation).startsWith('1#') && <TouchableOpacity style={styles.addHouseholdButton} disabled={isCreating} onPress={() => pendingLegacyHousehold ? assignLegacyHousehold(pendingLegacyHousehold,concession) : createLocalHousehold(concession)}>
          <AntDesign name={pendingLegacyHousehold?'link':'plus'} size={15} color={COLORS.white} /><Text style={styles.addHouseholdText}>{pendingLegacyHousehold?'Associer':'Ménage'}</Text>
        </TouchableOpacity>}
      </View>)}
    </View>}
    <View style={styles.searchBar}>
      <AntDesign name="search1" size={18} color={COLORS.textMuted} style={styles.searchIcon} />
      <TextInput value={field} onChangeText={text => { searchText(text); setField(text); }} style={styles.searchInput} placeholder="Rechercher par nom, coupon ou identifiant…" placeholderTextColor={COLORS.textMuted} />
      {field.length > 0 && <AntDesign name="close" size={16} color={COLORS.textMuted} onPress={() => { setField(''); setTodos(todos2); }} />}
    </View>
    {!loadIng && <Text style={styles.counter}>{todos.length} ménage{todos.length > 1 ? 's' : ''} disponible{todos.length > 1 ? 's' : ''}</Text>}
    {loadIng ? <View style={styles.centerLoader}><ActivityIndicator color={COLORS.primary} size="large" /><Text style={styles.loaderText}>Chargement…</Text></View> :
      <FlatList data={todos} renderItem={({item}) => <MenageItem todo={item} onAssignConcession={(household)=>{setPendingLegacyHousehold(household);setConcessionModalVisible(true)}} />} keyExtractor={(item, index) => String(item.localHouseholdId || item.code || index)} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={styles.emptyBox}><AntDesign name="inbox" size={48} color={COLORS.border} /><Text style={styles.emptyText}>Aucun ménage disponible</Text></View>} />}
    <Modal visible={concessionModalVisible} transparent animationType="slide" onRequestClose={() => setConcessionModalVisible(false)}>
      <View style={styles.modalBackdrop}><ScrollView contentContainerStyle={styles.modalScroll}><View style={styles.modalCard}>
        <Text style={styles.modalTitle}>{pendingLegacyHousehold?'Associer l’ancien ménage':'Nouvelle concession'}</Text>
        {pendingLegacyHousehold && concessions.length>0 && <Text style={styles.modalHint}>Vous pouvez fermer cette fenêtre puis choisir « Associer » sur une concession existante, ou créer une nouvelle concession ci-dessous.</Text>}
        <Text style={styles.modalLabel}>S1Q10_1_C. Statut d’habitation *</Text>
        <SelectList save="key" data={habitationStatuses} setSelected={setStatutHabitation} placeholder="Sélectionner le statut" defaultOption={habitationStatuses.find(item => item.key === statutHabitation)} boxStyles={styles.selectBox} inputStyles={styles.selectText} dropdownTextStyles={styles.selectText}/>
        <Text style={styles.modalLabel}>S1Q10_1_D. Situation géographique / description *</Text>
        <TextInput value={situationGeographique} onChangeText={setSituationGeographique} multiline placeholder="Décrire précisément la concession" placeholderTextColor={COLORS.textMuted} style={styles.descriptionInput}/>
        <View style={styles.modalActions}>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setConcessionModalVisible(false)}><Text style={styles.cancelText}>Annuler</Text></TouchableOpacity>
          <TouchableOpacity style={styles.confirmButton} disabled={isCreating} onPress={createConcession}>{isCreating ? <ActivityIndicator color={COLORS.white}/> : <Text style={styles.confirmText}>Enregistrer</Text>}</TouchableOpacity>
        </View>
      </View></ScrollView></View>
    </Modal>
  </View>;
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background, padding: SPACING.md},
  createButton: {height: 48, borderRadius: RADIUS.sm, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginBottom: SPACING.sm, ...SHADOWS.sm},
  createButtonDisabled: {opacity: 0.65},
  createButtonText: {color: COLORS.white, fontFamily: FONTS.SemiBold, fontSize: 14, marginLeft: SPACING.sm},
  concessionsBox: {marginBottom: SPACING.md},
  sectionTitle: {fontFamily: FONTS.Bold, color: COLORS.textPrimary, fontSize: 14, marginBottom: SPACING.sm},
  concessionCard: {backgroundColor: COLORS.surface, borderRadius: RADIUS.sm, padding: SPACING.sm, marginBottom: SPACING.sm, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border},
  concessionInfo: {flex: 1}, concessionTitle: {fontFamily: FONTS.SemiBold, color: COLORS.primary, fontSize: 14},
  concessionMeta: {fontFamily: FONTS.Medium, color: COLORS.textSecondary, fontSize: 12, marginTop: 2},
  concessionDescription: {fontFamily: FONTS.Regular, color: COLORS.textMuted, fontSize: 12, marginTop: 2},
  addHouseholdButton: {backgroundColor: COLORS.accent, borderRadius: RADIUS.sm, paddingHorizontal: SPACING.sm, height: 38, flexDirection: 'row', alignItems: 'center'},
  addHouseholdText: {color: COLORS.white, fontFamily: FONTS.SemiBold, marginLeft: 4, fontSize: 12},
  searchBar: {flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADIUS.sm, paddingHorizontal: SPACING.sm, height: 48, marginBottom: SPACING.sm, borderWidth: 1.5, borderColor: COLORS.border, ...SHADOWS.sm},
  searchIcon: {marginRight: SPACING.sm}, searchInput: {flex: 1, fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textPrimary},
  counter: {fontFamily: FONTS.Medium, fontSize: 12, color: COLORS.textMuted, marginBottom: SPACING.sm, textTransform: 'uppercase', letterSpacing: 0.5},
  centerLoader: {alignItems: 'center', marginTop: 60}, loaderText: {fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textMuted, marginTop: SPACING.sm},
  list: {paddingBottom: SPACING.lg}, emptyBox: {alignItems: 'center', marginTop: 60}, emptyText: {fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textMuted, marginTop: SPACING.md},
  modalBackdrop: {flex: 1, backgroundColor: 'rgba(15,23,42,0.55)', justifyContent: 'flex-end'},
  modalScroll: {flexGrow: 1, justifyContent: 'flex-end'}, modalCard: {backgroundColor: COLORS.surface, borderTopLeftRadius: RADIUS.lg, borderTopRightRadius: RADIUS.lg, padding: SPACING.lg},
  modalTitle: {fontFamily: FONTS.Bold, color: COLORS.textPrimary, fontSize: 19, marginBottom: SPACING.md},
  modalHint: {fontFamily:FONTS.Regular,color:COLORS.textSecondary,fontSize:13,marginBottom:SPACING.sm},
  modalLabel: {fontFamily: FONTS.SemiBold, color: COLORS.textPrimary, fontSize: 14, marginTop: SPACING.sm, marginBottom: 6},
  selectBox: {borderColor: COLORS.border, borderWidth: 1.5}, selectText: {color: COLORS.textPrimary},
  descriptionInput: {minHeight: 90, borderWidth: 1.5, borderColor: COLORS.border, borderRadius: RADIUS.sm, padding: SPACING.sm, color: COLORS.textPrimary, textAlignVertical: 'top'},
  modalActions: {flexDirection: 'row', justifyContent: 'flex-end', marginTop: SPACING.lg},
  cancelButton: {paddingHorizontal: SPACING.md, height: 44, justifyContent: 'center'}, cancelText: {color: COLORS.textSecondary, fontFamily: FONTS.SemiBold},
  confirmButton: {backgroundColor: COLORS.primary, borderRadius: RADIUS.sm, minWidth: 120, height: 44, alignItems: 'center', justifyContent: 'center'}, confirmText: {color: COLORS.white, fontFamily: FONTS.SemiBold},
});
export default ListMenage;
