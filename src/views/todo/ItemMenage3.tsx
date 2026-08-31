import React, {PropsWithChildren, useEffect, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ActivityIndicator} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import useAuth from '../../utilities/hook/useAuth';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

type TodoItemProps = PropsWithChildren<{todo: any}>;

const MenageItem3 = ({todo}: TodoItemProps) => {
  const auth = useAuth();
  const navigation = useNavigation();
  const [chargement, setChargement] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setChargement(false), 2000);
    return () => clearTimeout(t);
  }, [chargement]);

  const nomComplet =
    todo.surnomRepondant?.length > 0
      ? `${todo.nomRepondant} ${todo.prenomRepondant} dit ${todo.surnomRepondant}`
      : `${todo.nomRepondant} ${todo.prenomRepondant}`;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={async () => {
        auth?.menageCourantEdit(todo);
        await AsyncStorage.setItem('TAILLE', todo['tailleMenage'].toString());
        navigation.navigate('Identification du ménage');
      }}>
      {chargement && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator color={COLORS.primary} size="large" />
        </View>
      )}

      {/* Badge envoyé */}
      <View style={styles.sentBadge}>
        <AntDesign name="checkcircle" size={14} color={COLORS.success} />
        <Text style={styles.sentBadgeText}>Envoyé</Text>
      </View>

      {/* Avatar */}
      <View style={[styles.avatar, {backgroundColor: COLORS.success}]}>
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
          <Text style={styles.infoText}>
            Concession {todo.numeroConcession}
            {todo.numeroMenage ? `  •  Ménage ${todo.numeroMenage}` : ''}
          </Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsCol}>
        <TouchableOpacity
          style={[styles.iconBtn, {backgroundColor: COLORS.successLight}]}
          onPress={async () => {
            await AsyncStorage.setItem('TAILLE', todo['tailleMenage'].toString());
            navigation.navigate('Identification du ménage');
          }}>
          <AntDesign name="check" size={18} color={COLORS.success} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.iconBtn, {marginTop: 8, backgroundColor: COLORS.accentLight}]}
          onPress={async () => {
            setChargement(true);
            auth?.menageCourantEdit(todo);
            await AsyncStorage.setItem('TAILLE', todo['tailleMenage'].toString());
            navigation.navigate('Recapitulatif des données saisies');
          }}>
          <AntDesign name="eye" size={18} color={COLORS.accent} />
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
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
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
  sentBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  sentBadgeText: {
    fontFamily: FONTS.Medium,
    fontSize: 10,
    color: COLORS.success,
    marginLeft: 3,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {fontFamily: FONTS.Bold, fontSize: 20, color: COLORS.white},
  content: {flex: 1},
  name: {fontFamily: FONTS.Bold, fontSize: 15, color: COLORS.textPrimary, marginBottom: 6},
  infoRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 3},
  infoText: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 5,
  },
  actionsCol: {alignItems: 'center'},
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MenageItem3;
