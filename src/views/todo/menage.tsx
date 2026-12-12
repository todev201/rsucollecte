import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ActivityIndicator, Alert, Button, FlatList, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Geolocation from '@react-native-community/geolocation';
import useAuth from '../../utilities/hook/useAuth';
import {generateLocalHouseholdId, getRealmKey2, HOUSEHOLD_LOCAL_STATUSES, HOUSEHOLD_SOURCES} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';
import MenageItem from './ItemMenage';
import {SelectList} from 'react-native-dropdown-select-list';
import {generateLocalConcessionId, isValidGpsCapture, nextDocumentaryNumber} from '../../utilities/householdIdentification';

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
  const [concessionLongitude, setConcessionLongitude] = useState('');
  const [concessionLatitude, setConcessionLatitude] = useState('');
  const [concessionPrecision, setConcessionPrecision] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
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
      const locaux = Array.from(
        realm.objects<any>('menages')
          .filtered('codeLocalite == $0', String(codeLocalite))
          .sorted('dateCreation', true),
      ).map(item => {
        const plain = JSON.parse(JSON.stringify(item));
        return {...plain, code: plain.localHouseholdId, source: HOUSEHOLD_SOURCES.LOCAL, tailleMenage: plain.tailleMenagePreIdentifiee};
      });
      const resultat = locaux;
      const concessionsLocalite = Array.from(
        realm.objects<any>('concessions')
          .filtered('codeLocalite == $0', String(codeLocalite))
          .sorted('numeroConcession'),
      ).map(item => JSON.parse(JSON.stringify(item)));
      setConcessions(concessionsLocalite);
      setTodos(resultat); setTodos2(resultat);
    } catch (error) {
      console.error('Chargement des ménages impossible', error);
      Alert.alert('Erreur', 'Impossible de charger les ménages de cette localité.');
    } finally { realm?.close(); setLoadIng(false); }
  }, [auth?.localiteCourante, codeLocalite, idZdc]);

  useFocusEffect(useCallback(() => { setLoadIng(true); getMenage(); }, [getMenage]));

  const captureConcessionGps = () => {
    setGpsLoading(true);
    Geolocation.getCurrentPosition(
      position => {
        setConcessionLongitude(String(position.coords.longitude));
        setConcessionLatitude(String(position.coords.latitude));
        setConcessionPrecision(String(position.coords.accuracy));
        setGpsLoading(false);
      },
      error => {
        setGpsLoading(false);
        console.error('Capture GPS de la concession impossible', error);
        Alert.alert(
          'GPS indisponible',
          'Activez la localisation, autorisez son utilisation puis reprenez les coordonnees.',
        );
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 1000},
    );
  };

  const resetConcessionForm = () => {
    setStatutHabitation('');
    setSituationGeographique('');
    setConcessionLongitude('');
    setConcessionLatitude('');
    setConcessionPrecision('');
    setGpsLoading(false);
  };

  const openConcessionModal = (legacyHousehold:any = null) => {
    setPendingLegacyHousehold(legacyHousehold);
    resetConcessionForm();
    setConcessionModalVisible(true);
  };

  const createLocalHousehold = async (concession: any) => {
    if (creationLock.current) return;
    const householdIdZdc = String(concession?.idZdc ?? idZdc).trim();
    const householdCodeLocalite = String(concession?.codeLocalite ?? codeLocalite ?? '').trim();
    const householdNumeroZdc = String(concession?.numeroZdc ?? numeroZdc).trim();
    if (!householdCodeLocalite) {
      Alert.alert('Localité requise', 'Sélectionnez une localité valide avant de créer un ménage.'); return;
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
        localHouseholdId,
        codeLocalite: householdCodeLocalite,
        idZdc: householdIdZdc || null,
        numeroZdc: householdNumeroZdc,
        numeroZc,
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
    if (!isValidGpsCapture(concessionLongitude, concessionLatitude, concessionPrecision)) {
      Alert.alert(
        'Coordonnees GPS requises',
        'Prenez les coordonnees GPS de la concession avant de l enregistrer.',
      );
      return;
    }
    creationLock.current = true;
    setIsCreating(true);
    let realm: Realm | undefined;
    try {
      const key: any = await getRealmKey2();
      realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
      const selectedLocality = auth?.localiteCourante;
      const resolvedCodeLocalite = String(selectedLocality?.codeLocalite ?? codeLocalite ?? '').trim();
      if (!resolvedCodeLocalite) {
        Alert.alert(
          'Localité introuvable',
          'Cette affectation ne contient pas une localité exploitable. Actualisez les affectations puis réessayez.',
        );
        return;
      }
      const resolvedIdZdc = String(selectedLocality?.idZdc ?? '').trim();
      const resolvedNumeroZdc = String(selectedLocality?.numeroZdc ?? '').trim();
      const existingNumbers = Array.from(realm.objects<any>('concessions').filtered('codeLocalite == $0', resolvedCodeLocalite))
        .map(item => item.numeroConcession);
      const now = new Date().toISOString();
      const concession = {
        localConcessionId: generateLocalConcessionId(),
        idZdc: resolvedIdZdc || null,
        numeroZdc: resolvedNumeroZdc || null,
        codeLocalite: resolvedCodeLocalite,
        numeroConcession: nextDocumentaryNumber(existingNumbers),
        statutHabitation,
        situationGeographique: situationGeographique.trim(),
        longitude: concessionLongitude,
        latitude: concessionLatitude,
        precision: concessionPrecision,
        dateCreation: now,
        dateDerniereModification: now,
      };
      realm.write(() => realm?.create('concessions', concession));
      realm.close(); realm = undefined;
      setConcessionModalVisible(false);
      resetConcessionForm();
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
    <TouchableOpacity style={[styles.createButton, isCreating && styles.createButtonDisabled]} disabled={isCreating} activeOpacity={0.8} onPress={() => openConcessionModal()}>
      {isCreating ? <ActivityIndicator color={COLORS.white} size="small" /> : <AntDesign name="plus" size={18} color={COLORS.white} />}
      <Text style={styles.createButtonText}>{isCreating ? 'Création…' : 'Nouvelle concession'}</Text>
    </TouchableOpacity>
    {concessions.length > 0 && <View style={styles.concessionsBox}>
      <Text style={styles.sectionTitle}>Concessions de la localité</Text>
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
      <FlatList data={todos} renderItem={({item}) => <MenageItem todo={item} onAssignConcession={openConcessionModal} />} keyExtractor={(item, index) => String(item.localHouseholdId || item.code || index)} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={styles.emptyBox}><AntDesign name="inbox" size={48} color={COLORS.border} /><Text style={styles.emptyText}>Aucun ménage disponible</Text></View>} />}
    <Modal visible={concessionModalVisible} transparent animationType="slide" onRequestClose={() => setConcessionModalVisible(false)}>
      <View style={styles.modalBackdrop}><ScrollView contentContainerStyle={styles.modalScroll}><View style={styles.modalCard}>
        <Text style={styles.modalTitle}>{pendingLegacyHousehold?'Associer l’ancien ménage':'Nouvelle concession'}</Text>
        {pendingLegacyHousehold && concessions.length>0 && <Text style={styles.modalHint}>Vous pouvez fermer cette fenêtre puis choisir « Associer » sur une concession existante, ou créer une nouvelle concession ci-dessous.</Text>}
        <Text style={styles.modalLabel}>S1Q10_1_C. Statut d’habitation *</Text>
        <SelectList save="key" data={habitationStatuses} setSelected={setStatutHabitation} placeholder="Sélectionner le statut" defaultOption={habitationStatuses.find(item => item.key === statutHabitation)} boxStyles={styles.selectBox} inputStyles={styles.selectText} dropdownTextStyles={styles.selectText}/>
        <Text style={styles.modalLabel}>S1Q10_1_D. Situation géographique / description *</Text>
        <TextInput value={situationGeographique} onChangeText={setSituationGeographique} multiline placeholder="Décrire précisément la concession" placeholderTextColor={COLORS.textMuted} style={styles.descriptionInput}/>
        <Text style={styles.modalLabel}>Coordonnées GPS de la concession *</Text>
        <TouchableOpacity style={styles.gpsButton} disabled={gpsLoading} onPress={captureConcessionGps}>
          {gpsLoading ? <ActivityIndicator color={COLORS.white} size="small" /> : <AntDesign name="enviromento" size={18} color={COLORS.white} />}
          <Text style={styles.gpsButtonText}>{gpsLoading ? 'Localisation en cours…' : 'Prendre les coordonnées GPS'}</Text>
        </TouchableOpacity>
        <View style={styles.gpsValues}>
          <Text style={styles.gpsValue}>Longitude : {concessionLongitude || '—'}</Text>
          <Text style={styles.gpsValue}>Latitude : {concessionLatitude || '—'}</Text>
          <Text style={styles.gpsValue}>Précision : {concessionPrecision ? `${concessionPrecision} m` : '—'}</Text>
        </View>
        <View style={styles.modalActions}>
          <TouchableOpacity style={styles.cancelButton} onPress={() => {setConcessionModalVisible(false);resetConcessionForm();}}><Text style={styles.cancelText}>Annuler</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.confirmButton, (!isValidGpsCapture(concessionLongitude, concessionLatitude, concessionPrecision) || isCreating) && styles.createButtonDisabled]} disabled={isCreating || gpsLoading || !isValidGpsCapture(concessionLongitude, concessionLatitude, concessionPrecision)} onPress={createConcession}>{isCreating ? <ActivityIndicator color={COLORS.white}/> : <Text style={styles.confirmText}>Enregistrer</Text>}</TouchableOpacity>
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
  gpsButton: {height: 46, borderRadius: RADIUS.sm, backgroundColor: COLORS.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center'},
  gpsButtonText: {color: COLORS.white, fontFamily: FONTS.SemiBold, marginLeft: SPACING.sm},
  gpsValues: {marginTop: SPACING.sm, padding: SPACING.sm, borderRadius: RADIUS.sm, backgroundColor: COLORS.background},
  gpsValue: {fontFamily: FONTS.Medium, color: COLORS.textSecondary, fontSize: 13, marginVertical: 2},
  modalActions: {flexDirection: 'row', justifyContent: 'flex-end', marginTop: SPACING.lg},
  cancelButton: {paddingHorizontal: SPACING.md, height: 44, justifyContent: 'center'}, cancelText: {color: COLORS.textSecondary, fontFamily: FONTS.SemiBold},
  confirmButton: {backgroundColor: COLORS.primary, borderRadius: RADIUS.sm, minWidth: 120, height: 44, alignItems: 'center', justifyContent: 'center'}, confirmText: {color: COLORS.white, fontFamily: FONTS.SemiBold},
});
export default ListMenage;
