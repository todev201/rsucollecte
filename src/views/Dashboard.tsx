import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  StatusBar,
} from 'react-native';
import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';
import Realm from 'realm';
import {LOGO} from '../images';
import useAuth from '../utilities/hook/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AXIOS_INSTANCE from '../api/Instance';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {getRealmKey2, replaceSystematicLocalities} from '../utilities/utilities';
import {SYSTEMATIC_COLLECTOR_DATA_ENDPOINT} from '../api/endpoints';
import {hasUsableLocalityAssignments, isSystematicPassage} from '../utilities/systematicAssignments';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY} from '../theme';

const HomeView = ({navigation}) => {
  const auth = useAuth();
  const [loadIng, setLoadIng] = useState<boolean>(false);
  const [loadIng2, setLoadIng2] = useState<boolean>(false);
  const [loadIng3, setLoadIng3] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);
  const [login, setLogin] = useState<boolean>(false);
  const [show, setShow] = useState(true);
  const [enqueteurInfo, setEnqueteurInfo] = useState({
    nom: '',
    prenom: '',
    profil: '',
  });
  interface Account {username: string; password: string}
  const [formAuth, setFormAuth] = useState<Account>({username: '', password: ''});
  const isFormValid =
    formAuth.username?.length >= 4 && formAuth.password?.length >= 4;

  const onChangeText = (value: string, name: string) => {
    setFormAuth({...formAuth, [name]: value});
  };

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
    loadEnqueteurInfo();
  }, []);

  const loadEnqueteurInfo = async () => {
    const nom = (await AsyncStorage.getItem('nomEnqueteur')) || '';
    const prenom = (await AsyncStorage.getItem('prenomEnqueteur')) || '';
    const profil = (await AsyncStorage.getItem('profil')) || 'enqueteur';
    setEnqueteurInfo({nom, prenom, profil});
  };

  const notExistInSqlLite = async (enqueteur: any) => {
    const key = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    let loc = enqueteur['localites'];
    let codeLocExistantes: any = [];
    let clesZdExistantes: any = [];
    let locExistantes:any = realm.objects('localites');
    for (let index = 0; index < locExistantes.length; index++) {
      codeLocExistantes.push(locExistantes[index].codeLocalite);
      clesZdExistantes.push(
        locExistantes[index].idZdc || `LOCALITE-${locExistantes[index].codeLocalite}`,
      );
    }
    var newLoc = loc.filter(function (el: any) {
      const cleZd = el.idZdc ? String(el.idZdc) : `LOCALITE-${el.codeLocalite}`;
      return clesZdExistantes.includes(cleZd) == false;
    });
    if (newLoc.length > 0) {
      let men: any = [];
      for (let index = 0; index < newLoc.length; index++) {
        const menagesPreidentifies = Array.isArray(newLoc[index]['menagePreidentifies'])
          ? newLoc[index]['menagePreidentifies']
          : [];
        for (let index2 = 0; index2 < menagesPreidentifies.length; index2++) {
          men.push(menagesPreidentifies[index2]);
        }
      }
      for (let index = 0; index < men.length; index++) {
        console.log('Ménage à ajouter :', men[index]);
        if (men[index].surnomRepondant !== null) {
          realm.write(() => {
            realm.create('menagePreIdentifies', {
              code: men[index].code,
              nomRepondant: men[index].nomRepondant,
              surnomRepondant: men[index].surnomRepondant,
              telRepondant: men[index].telRepondant,
              numeroCoupon: '0',
              prenomRepondant: men[index].prenomRepondant,
              codeLocalite: men[index].codeLocalite,
              tailleMenage: men[index].tailleMenage,
              nomRepresentantConcession: men[index].nomRepresentantConcession,
              prenomRepresentantConcession:
                men[index].prenomRepresentantConcession,
              numeroConcession: men[index].numeroConcession,
              numeroMenage: men[index].numeroMenage,
            });
          });
        } else {
          realm.write(() => {
            realm.create('menagePreIdentifies', {
              code: men[index].code,
              nomRepondant: men[index].nomRepondant,
              surnomRepondant: '',
              telRepondant: men[index].telRepondant,
              numeroCoupon: '0',
              prenomRepondant: men[index].prenomRepondant,
              codeLocalite: men[index].codeLocalite,
              tailleMenage: men[index].tailleMenage,
              nomRepresentantConcession: men[index].nomRepresentantConcession,
              prenomRepresentantConcession:
                men[index].prenomRepresentantConcession,
              numeroConcession: men[index].numeroConcession,
              numeroMenage: men[index].numeroMenage,
            });
          });
        }
      }
      for (let index = 0; index < newLoc.length; index++) {
        realm.write(() => {
          realm.create('localites', {
            codeLocalite: newLoc[index].codeLocalite,
            nomRegion: newLoc[index].nomRegion,
            nomProvince: newLoc[index].nomProvince,
            codeRegion: newLoc[index].codeRegion,
            codeProvince: newLoc[index].codeProvince,
            codeCommune: newLoc[index].codeCommune,
            nomCommune: newLoc[index].nomCommune,
            libelleLocalite: newLoc[index].libelleLocalite,
            idZdc: String(newLoc[index].idZdc ?? ''),
            numeroZdc: String(newLoc[index].numeroZdc ?? ''),
            nomZdc: String(newLoc[index].nomZdc ?? ''),
            numeroZc: String(newLoc[index].numeroZc ?? ''),
            zd: newLoc[index].zd,
            milieuResidence: 'Urbain',
            qouta: 0,
          });
        });
      }
      Alert.alert(
        'Nouvelles localités chargées',
        'Les nouvelles localités ont été chargées avec succès.',
      );
      setFormAuth({username: '', password: ''});
    } else {
      Alert.alert('Information', 'Aucune nouvelle localité trouvée.');
      setFormAuth({username: '', password: ''});
    }

    var locOld = loc.filter(function (el: any) {
      return codeLocExistantes.includes(el.codeLocalite) == true;
    });
    if (locOld.length > 0) {
      let men: any = [];
      let codeMenExistant: any = [];
      for (let index = 0; index < locOld.length; index++) {
        const menagesPreidentifies = Array.isArray(locOld[index]['menagePreidentifies'])
          ? locOld[index]['menagePreidentifies']
          : [];
        for (let index2 = 0; index2 < menagesPreidentifies.length; index2++) {
          men.push(menagesPreidentifies[index2]);
        }
      }
      let menExistants: any = realm.objects('menagePreIdentifies');
      for (let index = 0; index < menExistants.length; index++) {
        codeMenExistant.push(menExistants[index].code);
      }
      var newMen = men.filter(function (el: any) {
        return codeMenExistant.includes(el.code) == false;
      });
      if (newMen.length > 0) {
        for (let index = 0; index < newMen.length; index++) {
          if (newMen[index].surnomRepondant !== null) {
            realm.write(() => {
              realm.create('menagePreIdentifies', {
                code: newMen[index].code,
                nomRepondant: newMen[index].nomRepondant,
                surnomRepondant: newMen[index].surnomRepondant,
                telRepondant: newMen[index].telRepondant,
                numeroCoupon: '0',
                prenomRepondant: newMen[index].prenomRepondant,
                codeLocalite: newMen[index].codeLocalite,
                tailleMenage: newMen[index].tailleMenage,
                nomRepresentantConcession:
                  newMen[index].nomRepresentantConcession,
                prenomRepresentantConcession:
                  newMen[index].prenomRepresentantConcession,
                numeroConcession: newMen[index].numeroConcession,
                numeroMenage: newMen[index].numeroMenage,
              });
            });
          } else {
            realm.write(() => {
              realm.create('menagePreIdentifies', {
                code: newMen[index].code,
                nomRepondant: newMen[index].nomRepondant,
                surnomRepondant: '',
                telRepondant: newMen[index].telRepondant,
                numeroCoupon: '0',
                prenomRepondant: newMen[index].prenomRepondant,
                codeLocalite: newMen[index].codeLocalite,
                tailleMenage: newMen[index].tailleMenage,
                nomRepresentantConcession:
                  newMen[index].nomRepresentantConcession,
                prenomRepresentantConcession:
                  newMen[index].prenomRepresentantConcession,
                numeroConcession: newMen[index].numeroConcession,
                numeroMenage: newMen[index].numeroMenage,
              });
            });
          }
        }
        Alert.alert(
          'Nouveaux ménages chargés',
          'Les nouveaux ménages ont été chargés avec succès.',
        );
        setFormAuth({username: '', password: ''});
      } else {
        Alert.alert(
          'Information',
          'Aucun nouveau ménage trouvé pour vos localités.',
        );
        setFormAuth({username: '', password: ''});
      }
    }
    realm.close();
  };

  const loadFromSql = async () => {
    const key = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    let loc: any = [];
    let men: any = [];
    const username: any = await AsyncStorage.getItem('username');
    const prenomEnqueteur: any = await AsyncStorage.getItem('prenomEnqueteur');
    loc = realm.objects('localites');
    let loc2 = [];
    men = realm.objects('menagePreIdentifies');
    for (let index = 0; index < loc.length; index++) {
      loc2.push(JSON.parse(JSON.stringify(loc[index])));
    }
    let men2 = [];
    for (let index = 0; index < men.length; index++) {
      men2.push(JSON.parse(JSON.stringify(men[index])));
    }
    for (let index = 0; index < loc2.length; index++) {
      var newMen = men2.filter(function (el: any) {
        return el.codeLocalite == loc[index].codeLocalite;
      });
      loc2[index]['menagePreIdentifies'] = newMen;
    }
    const enqJson = JSON.stringify({
      username: username,
      prenomEnqueteur: prenomEnqueteur,
    });
    const newEnqJson = JSON.parse(enqJson);
    newEnqJson.localites = loc2;
    auth?.enqueteurCourantEdit(newEnqJson);
    realm.close();
  };

  const callServer = async (user: string) => {
    const code: any = await AsyncStorage.getItem('username');
    if (user == code) {
      setLoadIng3(true);
      let token = '';
      try {
        const response = await AXIOS_INSTANCE.post(
          'api/authenticate',
          {password: 'DKDV7mVAQk+--n&', rememberMe: true, username: 'collecte'},
          {headers: {'Content-Type': 'application/json'}},
        );
        if (response.status === 200) {
          token = response.data.id_token;
          AXIOS_INSTANCE.defaults.headers.common.Authorization =
            `Bearer ${token}`;
        } else {
          setLoadIng3(false);
          Alert.alert('Échec', 'Échec de connexion au serveur');
          return;
        }
      } catch (error: any) {
        setLoadIng3(false);
        if (error?.response) {
          const splitError = error.response.data?.detail?.split('#');
          if (splitError && splitError[0] === 'SIG') {
            Alert.alert('Problème de connexion', splitError[1]);
          } else {
            Alert.alert('Échec', 'Échec de connexion au serveur');
          }
        } else {
          Alert.alert('Erreur', 'Réessayez plus tard');
        }
        return;
      }
      let response2 = null;
      try {
        response2 = await AXIOS_INSTANCE.post(
          SYSTEMATIC_COLLECTOR_DATA_ENDPOINT,
          {login: formAuth.username, password: formAuth.password},
          {headers: {'Content-Type': 'application/json'}},
        );
      } catch (error: any) {
        setLoadIng3(false);
        if (error?.response) {
          const splitError = error.response.data?.detail?.split('#');
          if (splitError && splitError[0] === 'SIG') {
            Alert.alert('Problème de connexion', splitError[1]);
          } else {
            Alert.alert('Échec', 'Échec de connexion au serveur');
          }
        } else {
          Alert.alert('Erreur', 'Réessayez plus tard');
        }
        return;
      }
      if (response2 && response2.status === 200) {
        const donnees = response2.data || {};
        if (!isSystematicPassage(donnees.typePassage)) {
          setLoadIng3(false);
          Alert.alert('Accès refusé', 'Le passage affecté doit être SYSTEMATIQUE.');
          return;
        }
        if (!hasUsableLocalityAssignments(donnees.localites)) {
          setLoadIng3(false);
          Alert.alert('Affectation invalide', 'Aucune localité exploitable n’est affectée à cet enquêteur.');
          return;
        }
        const localites = await replaceSystematicLocalities(donnees.localites);
        const realmKey: any = await getRealmKey2();
        const collectorRealm = new Realm({
          path: 'rsucollecte.realm',
          encryptionKey: new Uint8Array(realmKey),
        });
        try {
          const collectors: any = collectorRealm.objects('enqueteur');
          const collector = collectors.filtered(
            'codeEnqueteur == $0',
            String(donnees.codeEnqueteur ?? formAuth.username),
          )[0];
          if (collector) {
            collectorRealm.write(() => {
              collector.numeroEnqueteur = Number.isInteger(donnees.numeroEnqueteur)
                ? donnees.numeroEnqueteur
                : null;
              collector.typePassage = String(donnees.typePassage);
              collector.dateServer = donnees.dateServer == null
                ? null
                : String(donnees.dateServer);
              collector.nomEnqueteur = String(donnees.nomEnqueteur ?? '');
              collector.prenomEnqueteur = String(donnees.prenomEnqueteur ?? '');
              collector.codeControleur = String(donnees.codeControleur ?? '');
              collector.nomControleur = String(donnees.nomControleur ?? '');
              collector.prenomControleur = String(donnees.prenomControleur ?? '');
              collector.contactControleur = String(donnees.contactControleur ?? '');
            });
          }
        } finally {
          collectorRealm.close();
        }
        await Promise.all([
          AsyncStorage.setItem('nomEnqueteur', String(donnees.nomEnqueteur ?? '')),
          AsyncStorage.setItem('prenomEnqueteur', String(donnees.prenomEnqueteur ?? '')),
          AsyncStorage.setItem('numeroEnqueteur', String(donnees.numeroEnqueteur ?? '')),
          AsyncStorage.setItem('nomControleur', String(donnees.nomControleur ?? '')),
          AsyncStorage.setItem('prenomControleur', String(donnees.prenomControleur ?? '')),
          AsyncStorage.setItem('contactControleur', String(donnees.contactControleur ?? '')),
        ]);
        auth?.enqueteurCourantEdit({...donnees, localites});
        Alert.alert('Succès', 'Données chargées avec succès');
        setFormAuth({username: '', password: ''});
        setLogin(false);
        setLoadIng3(false);
        await loadEnqueteurInfo();
      } else {
        setLoadIng3(false);
        Alert.alert('Échec', 'Identifiants non valides');
      }
    } else {
      Alert.alert(
        'Accès refusé',
        "Vous n'êtes pas autorisé à effectuer cette opération.",
      );
    }
  };

  const ACTION_BUTTONS = [
    {
      label: 'Nouvelle Collecte',
      icon: 'plus-circle',
      color: COLORS.primary,
      onPress: () => {
        auth?.editionEdit('Non');
        navigation.navigate('Localités');
      },
    },
    {
      label: 'Édition',
      icon: 'edit',
      color: COLORS.accent,
      onPress: () => {
        auth?.editionEdit('Oui');
        navigation.navigate('Edition');
      },
    },
    {
      label: 'Ménages Envoyés',
      icon: 'check-circle',
      color: COLORS.success,
      onPress: () => {
        auth?.editionEdit('Oui');
        navigation.navigate('Ménages envoyés');
      },
    },
    {
      label: 'Recharger Données',
      icon: 'cloud-download',
      color: COLORS.warning,
      onPress: () => setLogin(true),
    },
  ];

  return (
    <View style={styles.flex}>
      <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <Image source={LOGO} style={styles.topLogo} />
          <View>
            <Text style={styles.topBarTitle}>RSU Collecte</Text>
            <Text style={styles.topBarSub}>v2.0</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => auth?.logout()}>
          <AntDesign name="logout" size={16} color={COLORS.white} />
          <Text style={styles.logoutText}>Quitter</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Welcome card */}
        {!loadIng2 ? (
          <View style={styles.welcomeCard}>
            <View style={styles.welcomeLeft}>
              <Text style={styles.welcomeTitle}>Bienvenue !</Text>
              <Text style={styles.welcomeSubtitle}>
                Vous pouvez démarrer à la fin du compte à rebours
              </Text>
            </View>
            <CountdownCircleTimer
              isPlaying
              duration={5}
              size={70}
              strokeWidth={6}
              colors={[COLORS.primary, COLORS.accent, COLORS.error, COLORS.error]}
              colorsTime={[5, 3, 1, 0]}
              onComplete={() => {
                setLoadIng(true);
                setLoadIng2(true);
              }}>
              {({remainingTime}) => (
                <Text style={styles.countdownText}>{remainingTime}</Text>
              )}
            </CountdownCircleTimer>
          </View>
        ) : null}

        {loadIng && (
          <>
            {/* Section actions */}
            <Text style={styles.sectionTitle}>Actions</Text>
            <View style={styles.actionsGrid}>
              {ACTION_BUTTONS.map((btn, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.actionCard, {borderTopColor: btn.color}]}
                  onPress={btn.onPress}
                  activeOpacity={0.8}>
                  <View style={[styles.actionIcon, {backgroundColor: btn.color + '18'}]}>
                    <FontAwesome name={btn.icon as any} size={26} color={btn.color} />
                  </View>
                  <Text style={styles.actionLabel}>{btn.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Spinner rechargement */}
            {loadIng3 && (
              <View style={styles.loadingRow}>
                <ActivityIndicator color={COLORS.warning} size={22} />
                <Text style={styles.loadingText}>Chargement en cours…</Text>
              </View>
            )}

            {/* Formulaire rechargement */}
            {login && (
              <View style={styles.reloadCard}>
                <Text style={styles.reloadTitle}>Recharger les données</Text>
                <Text style={styles.reloadSub}>
                  Entrez vos identifiants pour récupérer les nouvelles données
                  du serveur.
                </Text>

                <View style={styles.inputWrapper}>
                  <AntDesign
                    name="user"
                    size={16}
                    color={COLORS.primary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    autoCapitalize="none"
                    style={styles.input}
                    keyboardType="email-address"
                    placeholder="Nom d'utilisateur"
                    placeholderTextColor={COLORS.textMuted}
                    onChangeText={text =>
                      onChangeText(
                        text.toLowerCase().replace(/\s/g, ''),
                        'username',
                      )
                    }
                    value={formAuth?.username}
                    autoCorrect={false}
                  />
                </View>

                <View style={[styles.inputWrapper, {marginTop: SPACING.sm}]}>
                  <AntDesign
                    name="lock"
                    size={16}
                    color={COLORS.primary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    
                    placeholder="Mot de passe"
                    placeholderTextColor={COLORS.textMuted}
                    autoCapitalize="none"
                    secureTextEntry={!showPassword}
                    onChangeText={text => onChangeText(text, 'password')}
                    value={formAuth?.password}
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}>
                    <AntDesign
                      name={showPassword ? 'eye' : 'eyeo'}
                      size={20}
                      color={COLORS.primary}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.reloadBtns}>
                  <TouchableOpacity
                    style={[
                      styles.reloadAction,
                      !isFormValid && styles.reloadActionDisabled,
                    ]}
                    onPress={() => callServer(formAuth.username)}
                    disabled={!isFormValid}
                    activeOpacity={0.85}>
                    <AntDesign
                      name="clouduploado"
                      size={16}
                      color={COLORS.white}
                      style={{marginRight: 6}}
                    />
                    <Text style={styles.reloadActionText}>Lancer</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.reloadCancel}
                    onPress={() => setLogin(false)}
                    activeOpacity={0.85}>
                    <AntDesign
                      name="close"
                      size={16}
                      color={COLORS.primary}
                      style={{marginRight: 6}}
                    />
                    <Text style={styles.reloadCancelText}>Annuler</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: COLORS.background},
  scroll: {padding: SPACING.md, paddingBottom: SPACING.xxl},

  // Top bar
  topBar: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    ...SHADOWS.md,
  },
  topBarLeft: {flexDirection: 'row', alignItems: 'center'},
  topLogo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: COLORS.white,
    resizeMode: 'contain',
    backgroundColor: COLORS.white,
    marginRight: SPACING.sm,
  },
  topBarTitle: {fontFamily: FONTS.Bold, fontSize: 16, color: COLORS.white},
  topBarSub: {
    fontFamily: FONTS.Regular,
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  logoutText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: COLORS.white,
    marginLeft: 4,
  },

  // Welcome card
  welcomeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  welcomeLeft: {flex: 1, marginRight: SPACING.md},
  welcomeTitle: {
    fontFamily: FONTS.Bold,
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  welcomeSubtitle: {
    fontFamily: FONTS.Regular,
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  countdownText: {
    fontFamily: FONTS.Bold,
    fontSize: 22,
    color: COLORS.primary,
  },

  // Section title
  sectionTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  // Actions grid
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.xs,
    marginBottom: SPACING.md,
  },
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    margin: '1%',
    borderTopWidth: 3,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  actionLabel: {
    fontFamily: FONTS.SemiBold,
    fontSize: 13,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },

  // Loading
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warningLight,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
  },
  loadingText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: COLORS.warning,
    marginLeft: SPACING.sm,
  },

  // Reload card
  reloadCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.md,
  },
  reloadTitle: {
    fontFamily: FONTS.Bold,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  reloadSub: {
    fontFamily: FONTS.Regular,
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.background,
    height: 48,
    paddingHorizontal: SPACING.sm,
  },
  inputIcon: {marginRight: SPACING.sm},
  input: {
    flex: 1,
    fontFamily: FONTS.Regular,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  reloadBtns: {
    flexDirection: 'row',
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  reloadAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    height: 46,
    ...SHADOWS.sm,
  },
  reloadActionDisabled: {
    backgroundColor: COLORS.textMuted,
    elevation: 0,
  },
  reloadActionText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: COLORS.white,
  },
  reloadCancel: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primaryFaded,
    borderRadius: RADIUS.sm,
    height: 46,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  reloadCancelText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 14,
    color: COLORS.primary,
  },
});

export default HomeView;
