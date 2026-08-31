import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Button,
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../theme';

const REGLES = [
  {
    num: '1',
    text: "Mettre à jour la date et l'heure de la tablette avant de commencer la collecte.",
  },
  {
    num: '2',
    text: 'Commencer par le chef de ménage, puis le(s) conjoint(s), ensuite les enfants.',
  },
  {
    num: '3',
    text: 'Les champs obligatoires sont signalés par * à la fin de leur libellé.',
  },
  {
    num: '4',
    text: 'Si un champ obligatoire n\'est pas renseigné, le bouton "Suivant" reste inactif.',
  },
  {
    num: '5',
    text: 'Activer la localisation GPS de la tablette avant de démarrer la section 1.',
  },
  {
    num: '6',
    text: "Accorder les permissions Localisation et Caméra si l'application les demande.",
  },
  {
    num: '7',
    text: 'Vérifier la cohérence des informations avant de les enregistrer.',
  },
  {
    num: '8',
    text: "Ne jamais quitter l'application sans avoir sauvegardé la section en cours.",
  },
];

const Regle = ({navigation}) => {
  const auth = useAuth();
  const [nomPrenomEnq, setNomPrenomEnq] = useState('');
  const [nomPrenomCon, setNomPrenomCon] = useState('');
  const [contactCon, setContactCon] = useState('');
  const [isSelected, setSelection] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          onPress={() => auth?.logout()}
          title="DÉCONNEXION"
          color={COLORS.error}
        />
      ),
      headerStyle: {backgroundColor: COLORS.primary},
      headerTintColor: COLORS.white,
      headerTitleStyle: {fontFamily: FONTS.SemiBold},
    });
    loadData();
  }, []);

  const loadData = async () => {
    const nom = (await AsyncStorage.getItem('nomEnqueteur')) || '';
    const prenom = (await AsyncStorage.getItem('prenomEnqueteur')) || '';
    const nomCon = (await AsyncStorage.getItem('nomControleur')) || '';
    const prenomCon = (await AsyncStorage.getItem('prenomControleur')) || '';
    const contact = (await AsyncStorage.getItem('contactControleur')) || '';
    setNomPrenomEnq(`${nom} ${prenom}`.trim());
    setNomPrenomCon(`${nomCon} ${prenomCon}`.trim());
    setContactCon(contact);
  };

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}>

      {/* Bannière institution */}
      <View style={styles.banner}>
        <Text style={styles.bannerMin}>
          Ministère de la Famille et de la Solidarité
        </Text>
        <Text style={styles.bannerST}>
          Secrétariat Technique du Registre Social Unique (ST/RSU)
        </Text>
      </View>

      {/* Cartes enquêteur / contrôleur */}
      <View style={styles.agentsRow}>
        {/* Enquêteur */}
        <View style={styles.agentCard}>
          <View style={[styles.agentIcon, {backgroundColor: COLORS.primaryFaded}]}>
            <FontAwesome name="user" size={22} color={COLORS.primary} />
          </View>
          <Text style={styles.agentRole}>Agent de collecte</Text>
          <Text style={styles.agentName}>
            {nomPrenomEnq || '—'}
          </Text>
        </View>

        {/* Contrôleur */}
        <View style={styles.agentCard}>
          <View style={[styles.agentIcon, {backgroundColor: COLORS.accentLight}]}>
            <FontAwesome name="user-circle" size={22} color={COLORS.accent} />
          </View>
          <Text style={[styles.agentRole, {color: COLORS.accent}]}>
            Contrôleur
          </Text>
          <Text style={styles.agentName}>
            {nomPrenomCon || '—'}
          </Text>
          {contactCon ? (
            <View style={styles.contactRow}>
              <AntDesign name="phone" size={12} color={COLORS.textMuted} />
              <Text style={styles.contactText}>{contactCon}</Text>
            </View>
          ) : null}
        </View>
      </View>

      {/* Règles */}
      <View style={styles.rulesCard}>
        <View style={styles.rulesHeader}>
          <AntDesign name="infocirlce" size={18} color={COLORS.primary} />
          <Text style={styles.rulesTitle}>
            Règles de base pour la collecte
          </Text>
        </View>

        {REGLES.map((regle, idx) => (
          <View key={idx} style={styles.regleRow}>
            <View style={styles.regleNum}>
              <Text style={styles.regleNumText}>{regle.num}</Text>
            </View>
            <Text style={styles.regleText}>{regle.text}</Text>
          </View>
        ))}
      </View>

      {/* Confirmation lecture */}
      <View style={[styles.checkRow, {borderColor: isSelected ? COLORS.primary : COLORS.border}]}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          tintColors={{true: COLORS.primary, false: COLORS.border}}
        />
        <Text style={styles.checkLabel}>
          J'ai lu et pris en compte les règles ci-dessus
        </Text>
      </View>

      {/* Bouton commencer */}
      {isSelected && (
        <TouchableOpacity
          style={styles.startBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Accueil')}>
          <FontAwesome
            name="play-circle"
            size={20}
            color={COLORS.white}
            style={{marginRight: SPACING.sm}}
          />
          <Text style={styles.startBtnText}>Commencer</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: COLORS.background},
  scroll: {padding: SPACING.md, paddingBottom: SPACING.xxl},

  // Bannière
  banner: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  bannerMin: {
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: COLORS.white,
    textAlign: 'center',
  },
  bannerST: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 4,
  },

  // Agents
  agentsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  agentCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  agentIcon: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  agentRole: {
    fontFamily: FONTS.Medium,
    fontSize: 12,
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  agentName: {
    fontFamily: FONTS.Bold,
    fontSize: 14,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  contactText: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textMuted,
    marginLeft: 4,
  },

  // Règles
  rulesCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  rulesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rulesTitle: {
    fontFamily: FONTS.Bold,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  regleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  regleNum: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryFaded,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
    marginTop: 2,
    flexShrink: 0,
  },
  regleNumText: {
    fontFamily: FONTS.Bold,
    fontSize: 13,
    color: COLORS.primary,
  },
  regleText: {
    flex: 1,
    fontFamily: FONTS.Regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 21,
  },

  // Checkbox
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  checkLabel: {
    flex: 1,
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },

  // Bouton commencer
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    height: 54,
    ...SHADOWS.md,
  },
  startBtnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 17,
    color: COLORS.white,
  },
});

export default Regle;
