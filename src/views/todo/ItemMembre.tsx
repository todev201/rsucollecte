import React, {PropsWithChildren, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import useAuth from '../../utilities/hook/useAuth';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Dialog from 'react-native-dialog';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';
import {getRealmKey2} from '../../utilities/utilities';
import {deleteHouseholdMemberRecords} from '../../utilities/householdMemberDeletion';

type TodoItemProps = PropsWithChildren<{
  todo: any;
  onDeleted?: () => void | Promise<void>;
}>;

const MembreItem = ({todo, onDeleted}: TodoItemProps) => {
  const auth = useAuth();
  const [confirm, setConfirm] = useState(false);
  const navigation = useNavigation();
  const isChef = todo['partie1'].numeroOrdre === '1';

  const deletePersonByNumero = async (numero: string) => {
    let realm: Realm | undefined;
    try {
      const householdId = String(auth?.menageCourant?.code ?? '');
      const key: any = await getRealmKey2();
      realm = new Realm({
        path: 'rsucollecte.realm',
        encryptionKey: new Uint8Array(key),
      });
      const deletedCount = deleteHouseholdMemberRecords(
        realm,
        householdId,
        String(numero),
      );
      if (deletedCount === 0) {
        Alert.alert('Membre introuvable', 'Aucune donnée membre n’a été supprimée.');
        return;
      }
      await onDeleted?.();
      Alert.alert(
        'Suppression réussie',
        `Le membre "${todo['partie1'].nom} ${todo['partie1'].prenom}" a été supprimé.`,
      );
    } catch (error) {
      console.error('Impossible de supprimer le membre', error);
      Alert.alert(
        'Suppression impossible',
        'Le membre n’a pas pu être supprimé. Veuillez réessayer.',
      );
    } finally {
      realm?.close();
    }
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
        {isChef ? (
          <View style={styles.infoRow}>
            <AntDesign name="lock1" size={11} color={COLORS.textMuted} />
            <Text style={styles.infoText}>Chef protégé contre la suppression</Text>
          </View>
        ) : null}
      </View>

      {/* Bouton supprimer (pas pour le chef) */}
      {!isChef && (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`Supprimer ${todo['partie1'].nom} ${todo['partie1'].prenom}`}
          style={styles.deleteBtn}
          onPress={event => {
            event.stopPropagation();
            setConfirm(true);
          }}>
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
          onPress={async () => {
            setConfirm(false);
            await deletePersonByNumero(todo['partie1'].numeroOrdre);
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
