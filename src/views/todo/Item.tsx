import React, {PropsWithChildren} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../../utilities/hook/useAuth';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

type TodoItemProps = PropsWithChildren<{todo: any}>;

const TodoItem = ({todo}: TodoItemProps) => {
  const navigation = useNavigation();
  const auth = useAuth();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => {
        auth?.localiteCouranteEdit(todo);
        navigation.navigate('Collecte systématique');
      }}>
      {/* Icône localité */}
      <View style={styles.iconBox}>
        <FontAwesome name="map-marker" size={22} color={COLORS.primary} />
      </View>

      {/* Contenu */}
      <View style={styles.content}>
        <Text style={styles.zdName} numberOfLines={1}>
          {todo.libelleLocalite || todo.nomLocalite || 'Localité non renseignée'}
        </Text>
        <Text style={styles.detailText}>Code : {todo.codeLocalite || '—'}</Text>
        <Text style={styles.localiteName} numberOfLines={1}>
          Quota : {todo.quota ?? todo.qouta ?? 0}
        </Text>
        <Text style={styles.detailText} numberOfLines={1}>
          Région : {todo.nomRegion || 'Non renseignée'}
        </Text>
        <Text style={styles.detailText} numberOfLines={1}>
          Province : {todo.nomProvince || 'Non renseignée'}
        </Text>
        <Text style={styles.detailText} numberOfLines={1}>
          Commune : {todo.nomCommune || 'Non renseignée'}
        </Text>
      </View>

      {/* Chevron */}
      <AntDesign name="right" size={16} color={COLORS.textMuted} />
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
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryFaded,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  content: {flex: 1},
  zdName: {
    fontFamily: FONTS.Bold,
    fontSize: 15,
    color: COLORS.primary,
    marginBottom: 4,
  },
  localiteName: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  detailText: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 3,
  },
});

export default TodoItem;
