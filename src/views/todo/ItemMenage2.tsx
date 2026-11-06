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
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';
import {HOUSEHOLD_SOURCES} from '../../utilities/utilities';

type TodoItemProps = PropsWithChildren<{todo: any}>;

const MenageItem2 = ({todo}: TodoItemProps) => {
  const auth = useAuth();
  const navigation = useNavigation();
  const [chargement, setChargement] = useState(false);

  useEffect(() => {
    const handlerTimeOut = setTimeout(() => {
      setChargement(false);
    }, 2000);
    return () => clearTimeout(handlerTimeOut);
  }, [chargement]);

  const isLocal=todo.source===HOUSEHOLD_SOURCES.LOCAL;
  const nomComplet = todo.nomRepondant || todo.prenomRepondant
    ? (
    todo.surnomRepondant?.length > 0
      ? `${todo.nomRepondant} ${todo.prenomRepondant} dit ${todo.surnomRepondant}`
      : `${todo.nomRepondant} ${todo.prenomRepondant}`)
    : `Ménage local ${String(todo.localHouseholdId || '').slice(-10)}`;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={async () => {
        auth?.menageCourantEdit(todo);
        auth?.editionEdit('Oui');
        await AsyncStorage.setItem('TAILLE', String(todo['tailleMenage'] ?? ''));
        navigation.navigate('Identification du ménage');
      }}>
      {chargement && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator color={COLORS.primary} size="large" />
        </View>
      )}

      {/* Avatar */}
      <View style={[styles.avatar, {backgroundColor: COLORS.accent}]}>
        <Text style={styles.avatarText}>
          {(todo.nomRepondant || 'M')[0].toUpperCase()}
        </Text>
      </View>

      {/* Contenu */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{nomComplet}</Text>
        <View style={styles.infoRow}>
          <AntDesign name="phone" size={12} color={COLORS.primary} />
          <Text style={styles.infoText}>{todo.telRepondant}</Text>
        </View>
        <View style={styles.infoRow}>
          <FontAwesome name="home" size={12} color={COLORS.textMuted} />
          <Text style={styles.infoText}>{isLocal
            ? `${todo.statutLocal || 'NON ENVOYÉ'} • ${String(todo.localHouseholdId || '').slice(-10)}`
            : `Concession ${todo.numeroConcession}${todo.numeroMenage ? ` • Ménage ${todo.numeroMenage}` : ''}`}
          </Text>
        </View>
        {todo.nomRepresentantConcession?.length > 0 && (
          <View style={styles.infoRow}>
            <AntDesign name="user" size={12} color={COLORS.textMuted} />
            <Text style={styles.infoText} numberOfLines={1}>
              Chef : {todo.nomRepresentantConcession}{' '}
              {todo.prenomRepresentantConcession}
            </Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actionsCol}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={async () => {
            auth?.menageCourantEdit(todo);
            auth?.editionEdit('Oui');
            await AsyncStorage.setItem('TAILLE', String(todo['tailleMenage'] ?? ''));
            navigation.navigate('Identification du ménage');
          }}>
          <AntDesign name="edit" size={18} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Voir le résumé du ménage"
          style={styles.summaryBtn}
          onPress={async () => {
            setChargement(true);
            auth?.menageCourantEdit(todo);
            auth?.editionEdit('Oui');
            await AsyncStorage.setItem('TAILLE', String(todo['tailleMenage'] ?? ''));
            navigation.navigate('Recapitulatif des données saisies');
            setChargement(false);
          }}>
          <AntDesign name="eye" size={18} color={COLORS.accent} />
          <Text style={styles.summaryBtnText}>Résumé</Text>
        </TouchableOpacity>
      </View>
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
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    zIndex: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accent,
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
  actionsCol: {alignItems: 'center', marginLeft: SPACING.sm},
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryFaded,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryBtn: {
    minHeight: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    marginTop: SPACING.sm,
  },
  summaryBtnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 12,
    color: COLORS.accent,
    marginLeft: 5,
  },
});

export default MenageItem2;
