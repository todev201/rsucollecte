import React, {PropsWithChildren, useEffect, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import useAuth from '../../utilities/hook/useAuth';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Dialog from 'react-native-dialog';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

type TodoItemProps = PropsWithChildren<{todo: any}>;

const MembreItem = ({todo}: TodoItemProps) => {
  const auth = useAuth();
  const [confirm, setConfirm] = useState(false);
  const navigation = useNavigation();
  const isChef = todo['partie1'].numeroOrdre === '1';

  const deletePersonByNumero = (numero: string) => {
    let realm = new Realm({path: 'rsucollecte.realm'});
    const s1 = realm
      .objects('section3_1')
      .filtered(`numeroOrdre=='${numero}'`)
      .filtered(`numeroMenage=='${auth?.menageCourant.code}'`);
    const s2 = realm
      .objects('section3_2')
      .filtered(`numeroOrdre=='${numero}'`)
      .filtered(`numeroMenage=='${auth?.menageCourant.code}'`);
    if (s1.length > 0) {
      realm.write(() => realm.delete(s1));
    }
    if (s2.length > 0) {
      realm.write(() => realm.delete(s2));
      Alert.alert(
        'Suppression réussie',
        `Le membre "${todo['partie1'].nom} ${todo['partie1'].prenom}" a été supprimé.`,
      );
    }
    realm.close();
  };

  return (
    <TouchableOpacity
      style={[styles.card, isChef && styles.cardChef]}
      activeOpacity={0.8}
      onPress={() => {
        auth?.numeroOrdreCourantEdit(todo['partie1'].numeroOrdre);
        navigation.navigate('Membres du ménage (1/2)');
      }}>
      {/* Avatar avec numéro ordre */}
      <View style={[styles.avatar, isChef && {backgroundColor: COLORS.primary}]}>
        <Text style={styles.avatarText}>{todo['partie1'].numeroOrdre}</Text>
      </View>

      {/* Infos membre */}
      <View style={styles.content}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>
            {todo['partie1'].nom} {todo['partie1'].prenom}
          </Text>
          {isChef && (
            <View style={styles.chefBadge}>
              <FontAwesome name="star" size={10} color={COLORS.primary} />
              <Text style={styles.chefBadgeText}>Chef</Text>
            </View>
          )}
        </View>
        {todo['partie1'].sexe ? (
          <View style={styles.infoRow}>
            <AntDesign name="user" size={11} color={COLORS.textMuted} />
            <Text style={styles.infoText}>
              {todo['partie1'].sexe} • {todo['partie1'].age} ans
            </Text>
          </View>
        ) : null}
        <View style={styles.infoRow}>
          <AntDesign name="edit" size={11} color={COLORS.primary} />
          <Text style={[styles.infoText, {color: COLORS.primary}]}>
            Appuyez pour modifier
          </Text>
        </View>
      </View>

      {/* Bouton supprimer (pas pour le chef) */}
      {!isChef && (
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => setConfirm(true)}>
          <AntDesign name="delete" size={18} color={COLORS.error} />
        </TouchableOpacity>
      )}

      {/* Dialog confirmation suppression */}
      <Dialog.Container visible={confirm}>
        <Dialog.Title>Confirmation de suppression</Dialog.Title>
        <Dialog.Description>
          Voulez-vous vraiment supprimer{' '}
          <Text style={{color: COLORS.error, fontFamily: FONTS.Bold}}>
            {todo['partie1'].nom} {todo['partie1'].prenom}
          </Text>{' '}
          de la liste des membres ?
        </Dialog.Description>
        <Dialog.Button label="Annuler" onPress={() => setConfirm(false)} />
        <Dialog.Button
          label="Supprimer"
          onPress={() => {
            deletePersonByNumero(todo['partie1'].numeroOrdre);
            setConfirm(false);
          }}
        />
      </Dialog.Container>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  cardChef: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontFamily: FONTS.Bold,
    fontSize: 18,
    color: COLORS.white,
  },
  content: {flex: 1},
  nameRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 4},
  name: {
    fontFamily: FONTS.Bold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginRight: 8,
  },
  chefBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryFaded,
    borderRadius: RADIUS.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  chefBadgeText: {
    fontFamily: FONTS.Medium,
    fontSize: 10,
    color: COLORS.primary,
    marginLeft: 3,
  },
  infoRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 2},
  infoText: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textMuted,
    marginLeft: 5,
  },
  deleteBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.errorLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MembreItem;
