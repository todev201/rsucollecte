import React, {PropsWithChildren, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import useAuth from '../../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Dialog from 'react-native-dialog';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRealmKey2} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

type TodoItemProps = PropsWithChildren<{todo: any}>;

const MenageItem = ({todo}: TodoItemProps) => {
  const auth = useAuth();
  const navigation = useNavigation();
  const [confirm, setConfirm] = useState(false);
  const [confirm2, setConfirm2] = useState(false);
  const [debut, setDebut] = useState(false);

  const getData = async () => {
    const key: any = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    let section1 = realm
      .objects('section1')
      .filtered(`numeroMenage=='${todo.code}'`);
    if (section1.length > 0) {
      setDebut(true);
    }
    realm.close();
  };

  useEffect(() => {
    getData();
  }, []);

  const nomComplet = todo.surnomRepondant?.length > 0
    ? `${todo.nomRepondant} ${todo.prenomRepondant} dit ${todo.surnomRepondant}`
    : `${todo.nomRepondant} ${todo.prenomRepondant}`;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => setConfirm(true)}>
      {/* Avatar initiales */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {(todo.nomRepondant || 'M')[0].toUpperCase()}
        </Text>
      </View>

      {/* Contenu principal */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{nomComplet}</Text>

        <View style={styles.infoRow}>
          <AntDesign name="phone" size={12} color={COLORS.primary} />
          <Text style={styles.infoText}>{todo.telRepondant}</Text>
        </View>

        <View style={styles.infoRow}>
          <FontAwesome name="home" size={12} color={COLORS.textMuted} />
          <Text style={styles.infoText}>
            Concession {todo.numeroConcession}
            {todo.numeroMenage ? `  •  Ménage ${todo.numeroMenage}` : ''}
          </Text>
        </View>

        {todo.nomRepresentantConcession?.length > 0 && (
          <View style={styles.infoRow}>
            <AntDesign name="user" size={12} color={COLORS.textMuted} />
            <Text style={styles.infoText} numberOfLines={1}>
              Chef concession : {todo.nomRepresentantConcession}{' '}
              {todo.prenomRepresentantConcession}
            </Text>
          </View>
        )}
      </View>

      {/* Badge statut */}
      <View style={styles.statusCol}>
        {debut ? (
          <View style={styles.badgeWarning}>
            <Text style={styles.badgeText}>En cours</Text>
          </View>
        ) : (
          <View style={styles.badgeNew}>
            <Text style={[styles.badgeText, {color: COLORS.accent}]}>Nouveau</Text>
          </View>
        )}
        <AntDesign name="right" size={14} color={COLORS.textMuted} style={{marginTop: 8}} />
      </View>

      {/* Dialog confirmation 1 */}
      <Dialog.Container visible={confirm}>
        <Dialog.Title>Confirmation requise</Dialog.Title>
        <Dialog.Description>
          Êtes-vous sûr d'être dans le ménage de{' '}
          <Text style={{color: COLORS.primary, fontFamily: FONTS.Bold}}>
            {todo.nomRepondant} {todo.prenomRepondant}
          </Text>{' '}
          et que ce ménage vous a été affecté ?
        </Dialog.Description>
        <Dialog.Button label="Non" onPress={() => setConfirm(false)} />
        <Dialog.Button
          label="Oui"
          onPress={() => {
            setConfirm2(true);
            setConfirm(false);
          }}
        />
      </Dialog.Container>

      {/* Dialog confirmation 2 */}
      <Dialog.Container visible={confirm2}>
        <Dialog.Title>Avertissement important</Dialog.Title>
        <Dialog.Description>
          <Text style={{color: COLORS.error}}>
            Toute erreur de confirmation est passible de sanction. Confirmez-vous ?
          </Text>
        </Dialog.Description>
        <Dialog.Button label="Non" onPress={() => setConfirm2(false)} />
        <Dialog.Button
          label="Je confirme"
          onPress={async () => {
            auth?.editionEdit('Non');
            auth?.menageCourantEdit(todo);
            await AsyncStorage.setItem('TAILLE', todo['tailleMenage'].toString());
            if (auth?.menageEnquete.includes(todo.code)) {
              navigation.navigate('Identification du ménage');
            } else {
              navigation.navigate("Date et heure de début d'enrégistrement");
            }
            setConfirm2(false);
          }}
        />
      </Dialog.Container>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontFamily: FONTS.Bold,
    fontSize: 20,
    color: COLORS.white,
  },
  content: {flex: 1},
  name: {
    fontFamily: FONTS.Bold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  infoText: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 5,
  },
  statusCol: {alignItems: 'flex-end', justifyContent: 'flex-start'},
  badgeWarning: {
    backgroundColor: COLORS.warningLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeNew: {
    backgroundColor: COLORS.accentLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontFamily: FONTS.Medium,
    fontSize: 11,
    color: COLORS.warning,
  },
});

export default MenageItem;
