import React, {PropsWithChildren, useEffect, useRef, useState} from 'react';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dialog from 'react-native-dialog';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import useAuth from '../../utilities/hook/useAuth';
import {getRealmKey2, HOUSEHOLD_LOCAL_STATUSES, HOUSEHOLD_SOURCES} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

type TodoItemProps = PropsWithChildren<{todo: any; onAssignConcession?: (household:any)=>void}>;

const MenageItem = ({todo,onAssignConcession}: TodoItemProps) => {
  const auth = useAuth();
  const navigation = useNavigation<any>();
  const [confirm, setConfirm] = useState(false);
  const [confirm2, setConfirm2] = useState(false);
  const [debut, setDebut] = useState(false);
  const [isSelecting, setIsSelecting] = useState(false);
  const selectionLock = useRef(false);
  const isLocal = todo.source === HOUSEHOLD_SOURCES.LOCAL;

  useEffect(() => {
    if (isLocal) return;
    const getData = async () => {
      let realm: Realm | undefined;
      try {
        const key: any = await getRealmKey2();
        realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
        const section1 = realm.objects('section1').filtered('numeroMenage == $0', todo.code);
        setDebut(section1.length > 0);
      } finally { realm?.close(); }
    };
    getData();
  }, [isLocal, todo.code]);

  const selectLocalHousehold = async () => {
    if (selectionLock.current) return;
    selectionLock.current = true;
    setIsSelecting(true);
    let realm: Realm | undefined;
    try {
      const key: any = await getRealmKey2();
      realm = new Realm({path: 'rsucollecte.realm', encryptionKey: new Uint8Array(key)});
      const stored = realm.objectForPrimaryKey<any>('menages', todo.localHouseholdId);
      if (!stored) throw new Error('Ménage local introuvable');
      const plain = JSON.parse(JSON.stringify(stored));
      if (plain.statutLocal === HOUSEHOLD_LOCAL_STATUSES.BROUILLON) {
        realm.write(() => {
          stored.statutLocal = HOUSEHOLD_LOCAL_STATUSES.EN_COURS;
          stored.dateDerniereModification = new Date().toISOString();
        });
      }
      const refreshed = JSON.parse(JSON.stringify(stored));
      const selected = {...refreshed, code: refreshed.localHouseholdId, tailleMenage: refreshed.tailleMenagePreIdentifiee};
      if (selected.code !== todo.localHouseholdId) throw new Error('Identifiant local incohérent');
      auth?.menageCourantEdit(selected);
      navigation.navigate("Date et heure de début d'enrégistrement");
    } catch (error) {
      console.error('Sélection du ménage local impossible', error);
      Alert.alert('Erreur', 'Impossible de sélectionner ce ménage local.');
    } finally {
      realm?.close();
      selectionLock.current = false;
      setIsSelecting(false);
    }
  };

  const nomComplet = [todo.nomRepondant, todo.prenomRepondant].filter(Boolean).join(' ');
  const nomAffiche = nomComplet || 'Ménage non renseigné';
  const identifiantCourt = String(todo.localHouseholdId || '').slice(-10);
  const dateCreation = todo.dateCreation ? new Date(todo.dateCreation).toLocaleDateString('fr-FR') : 'Date inconnue';

  return <TouchableOpacity style={styles.card} activeOpacity={0.8} disabled={isSelecting} onPress={isLocal ? selectLocalHousehold : () => setConfirm(true)}>
    <View style={[styles.avatar, isLocal && styles.avatarLocal]}><Text style={styles.avatarText}>{(todo.nomRepondant || 'M')[0].toUpperCase()}</Text></View>
    <View style={styles.content}>
      <Text style={styles.name} numberOfLines={1}>{nomAffiche}</Text>
      {isLocal ? <>
        <Text style={styles.infoText}>ID local · {identifiantCourt}</Text>
        <Text style={styles.infoText}>Créé le {dateCreation}</Text>
        {!todo.localConcessionId && <TouchableOpacity style={styles.assignButton} onPress={(event:any)=>{event.stopPropagation?.();onAssignConcession?.(todo)}}>
          <Text style={styles.assignButtonText}>Associer à une concession</Text>
        </TouchableOpacity>}
      </> : <>
        <View style={styles.infoRow}><AntDesign name="phone" size={12} color={COLORS.primary} /><Text style={styles.infoText}>{todo.telRepondant || 'Téléphone non renseigné'}</Text></View>
        <View style={styles.infoRow}><FontAwesome name="home" size={12} color={COLORS.textMuted} /><Text style={styles.infoText}>Concession {todo.numeroConcession || 'non renseignée'}{todo.numeroMenage ? ` · Ménage ${todo.numeroMenage}` : ''}</Text></View>
        {todo.nomRepresentantConcession?.length > 0 && <View style={styles.infoRow}><AntDesign name="user" size={12} color={COLORS.textMuted} /><Text style={styles.infoText} numberOfLines={1}>Chef concession : {todo.nomRepresentantConcession} {todo.prenomRepresentantConcession}</Text></View>}
      </>}
    </View>
    <View style={styles.statusCol}>
      {isLocal ? <View style={styles.badgeLocal}><Text style={styles.badgeLocalText}>{todo.statutLocal || 'BROUILLON'}</Text></View> : debut ?
        <View style={styles.badgeWarning}><Text style={styles.badgeText}>En cours</Text></View> :
        <View style={styles.badgeNew}><Text style={styles.badgeNewText}>Nouveau</Text></View>}
      <AntDesign name="right" size={14} color={COLORS.textMuted} style={styles.chevron} />
    </View>
    {!isLocal && <>
      <Dialog.Container visible={confirm}>
        <Dialog.Title>Confirmation requise</Dialog.Title>
        <Dialog.Description>Êtes-vous sûr d'être dans le ménage de <Text style={styles.dialogName}>{nomAffiche}</Text> et que ce ménage vous a été affecté ?</Dialog.Description>
        <Dialog.Button label="Non" onPress={() => setConfirm(false)} />
        <Dialog.Button label="Oui" onPress={() => {setConfirm2(true); setConfirm(false);}} />
      </Dialog.Container>
      <Dialog.Container visible={confirm2}>
        <Dialog.Title>Avertissement important</Dialog.Title>
        <Dialog.Description><Text style={{color: COLORS.error}}>Toute erreur de confirmation est passible de sanction. Confirmez-vous ?</Text></Dialog.Description>
        <Dialog.Button label="Non" onPress={() => setConfirm2(false)} />
        <Dialog.Button label="Je confirme" onPress={async () => {
          auth?.editionEdit('Non'); auth?.menageCourantEdit(todo);
          await AsyncStorage.setItem('TAILLE', String(todo.tailleMenage ?? ''));
          if (auth?.menageEnquete.includes(todo.code)) navigation.navigate('Identification du ménage');
          else navigation.navigate("Date et heure de début d'enrégistrement");
          setConfirm2(false);
        }} />
      </Dialog.Container>
    </>}
  </TouchableOpacity>;
};

const styles = StyleSheet.create({
  card: {flexDirection: 'row', alignItems: 'flex-start', backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: SPACING.md, marginBottom: SPACING.sm, ...SHADOWS.sm},
  avatar: {width: 48, height: 48, borderRadius: RADIUS.full, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginRight: SPACING.md},
  avatarLocal: {backgroundColor: COLORS.accent}, avatarText: {fontFamily: FONTS.Bold, fontSize: 20, color: COLORS.white}, content: {flex: 1},
  name: {fontFamily: FONTS.Bold, fontSize: 15, color: COLORS.textPrimary, marginBottom: 6}, infoRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 3},
  infoText: {fontFamily: FONTS.Regular, fontSize: 12, color: COLORS.textSecondary, marginLeft: 5, marginBottom: 3}, statusCol: {alignItems: 'flex-end', justifyContent: 'flex-start'},
  badgeWarning: {backgroundColor: COLORS.warningLight, borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 3}, badgeNew: {backgroundColor: COLORS.accentLight, borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 3},
  badgeLocal: {backgroundColor: COLORS.accentLight, borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 3}, badgeText: {fontFamily: FONTS.Medium, fontSize: 11, color: COLORS.warning},
  badgeNewText: {fontFamily: FONTS.Medium, fontSize: 11, color: COLORS.accent}, badgeLocalText: {fontFamily: FONTS.Medium, fontSize: 10, color: COLORS.accent}, chevron: {marginTop: 8}, dialogName: {color: COLORS.primary, fontFamily: FONTS.Bold},
  assignButton: {alignSelf:'flex-start',marginTop:6,backgroundColor:COLORS.primaryFaded,borderRadius:RADIUS.sm,paddingHorizontal:8,paddingVertical:6},
  assignButtonText: {fontFamily:FONTS.SemiBold,fontSize:11,color:COLORS.primary},
});
export default MenageItem;
