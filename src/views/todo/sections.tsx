import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../../theme';

const SECTION_LIST = [
  {
    label: 'Identification du ménage',
    screen: 'Identification du ménage',
    icon: 'map-marker',
    iconLib: 'FontAwesome',
    color: COLORS.primary,
    num: '1',
  },
  {
    label: 'Renseignements de contrôle',
    screen: 'Renseignements de controle',
    icon: 'file-text-o',
    iconLib: 'FontAwesome',
    color: '#7C3AED',
    num: '2',
  },
  {
    label: 'Caractéristiques des membres',
    screen: 'Membres du ménage (1/2)',
    icon: 'users',
    iconLib: 'FontAwesome',
    color: COLORS.accent,
    num: '3',
  },
  {
    label: 'Logement, eau et assainissement',
    screen: 'Logement,eau et assainissement',
    icon: 'home',
    iconLib: 'FontAwesome',
    color: COLORS.info,
    num: '4',
  },
  {
    label: "Moyens d'existence",
    screen: "Moyen d'existence (1/2)",
    icon: 'briefcase',
    iconLib: 'FontAwesome',
    color: '#D97706',
    num: '5',
  },
  {
    label: 'Possession de biens',
    screen: 'Possession de bien par le ménage (1/2)',
    icon: 'shopping-cart',
    iconLib: 'FontAwesome',
    color: '#DB2777',
    num: '6',
  },
  {
    label: 'Accès aux services sociaux',
    screen: 'Accès aux services sociaux de base',
    icon: 'hospital-o',
    iconLib: 'FontAwesome',
    color: COLORS.success,
    num: '7',
  },
  {
    label: "Terminer l'enquête",
    screen: "Date et heure de fin d'enrégistrement",
    icon: 'check-square-o',
    iconLib: 'FontAwesome',
    color: COLORS.error,
    num: '✓',
  },
];

const Sections = ({navigation}) => {
  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.pageTitle}>Sections de l'enquête</Text>
      <Text style={styles.pageSubtitle}>
        Sélectionnez une section pour y accéder directement
      </Text>

      {SECTION_LIST.map((section, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => navigation.navigate(section.screen)}>
          {/* Numéro section */}
          <View style={[styles.numBadge, {backgroundColor: section.color}]}>
            <Text style={styles.numText}>{section.num}</Text>
          </View>

          {/* Icône */}
          <View style={[styles.iconBox, {backgroundColor: section.color + '18'}]}>
            <FontAwesome name={section.icon as any} size={22} color={section.color} />
          </View>

          {/* Label */}
          <Text style={styles.label}>{section.label}</Text>

          {/* Chevron */}
          <AntDesign name="right" size={16} color={COLORS.textMuted} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: COLORS.background},
  scroll: {padding: SPACING.md, paddingBottom: SPACING.xxl},

  pageTitle: {
    fontFamily: FONTS.Bold,
    fontSize: 20,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontFamily: FONTS.Regular,
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: SPACING.lg,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  numBadge: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  numText: {
    fontFamily: FONTS.Bold,
    fontSize: 12,
    color: COLORS.white,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  label: {
    flex: 1,
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
});

export default Sections;
