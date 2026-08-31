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
        navigation.navigate('Ménages Pré-identifiés');
      }}>
      {/* Icône localité */}
      <View style={styles.iconBox}>
        <FontAwesome name="map-marker" size={22} color={COLORS.primary} />
      </View>

      {/* Contenu */}
      <View style={styles.content}>
        <Text style={styles.localiteName} numberOfLines={1}>
          {todo.libelleLocalite}
        </Text>
        <View style={styles.tagsRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{todo.nomRegion}</Text>
          </View>
          <View style={[styles.tag, {backgroundColor: COLORS.accentLight}]}>
            <Text style={[styles.tagText, {color: COLORS.accent}]}>
              {todo.nomProvince}
            </Text>
          </View>
          <View style={[styles.tag, {backgroundColor: COLORS.infoLight}]}>
            <Text style={[styles.tagText, {color: COLORS.info}]}>
              {todo.nomCommune}
            </Text>
          </View>
        </View>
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
  localiteName: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  tagsRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 4},
  tag: {
    backgroundColor: COLORS.primaryFaded,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: {
    fontFamily: FONTS.Regular,
    fontSize: 11,
    color: COLORS.primary,
  },
});

export default TodoItem;
