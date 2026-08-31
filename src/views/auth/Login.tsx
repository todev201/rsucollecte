import React, {useEffect, useState} from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import AXIOS_INSTANCE from '../../api/Instance';
import useAuth from '../../utilities/hook/useAuth';
import {LOGO} from '../../images';
import {Buffer} from 'buffer';
import {ActivityIndicator} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Realm from 'realm';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {getSecrets} from '../../utilities/secret';
import {
  getRealmKey2,
  getRealmKeyFromSinfo,
  useRealm,
} from '../../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING, TYPOGRAPHY} from '../../theme';

const username = 'ouedraogoaris@gmail.com';
const password = '2885351';
let bol = '';
let authorization =
  'Basic ' + new Buffer(username + ':' + password).toString('base64');

interface Account {
  username: string;
  password: string;
}

const LoginView = ({navigation}) => {
  let token = '';
  const auth = useAuth();
  const [lock, setLock] = useState(false);
  const [eye, setEye] = useState(true);
  const [key, setKeye] = useState<any>();
  const [show, setShow] = useState(true);
  const [loadIng, setLoadIng] = useState(false);
  const [formAuth, setFormAuth] = useState<Account>({
    username: '',
    password: '',
  });

  const getKey = async () => {
    const key = await getRealmKeyFromSinfo();
    setKeye(new Uint8Array(key));
  };

  const realm = useRealm();

  useEffect(() => {
    if (realm) {
      const allSchemas = realm.schema;
    }
  }, [realm]);

  const onChangeText = (value: string, name: string) => {
    setFormAuth({...formAuth, [name]: value});
  };

  const notExistInSqlLite = async (enqueteur: any) => {
    const key: any = await getRealmKey2();
    let loc = enqueteur['localites'];
    if (enqueteur['dateServer']) {
      let dateServer = enqueteur['dateServer'];
      let dateNow = new Date().toISOString().split('T')[0];
      if (dateServer != dateNow) {
        Alert.alert(
          "Mise à jour requise",
          "Veuillez mettre la date et l'heure de la tablette à jour",
        );
      }
    }
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    realm.write(() => {
      realm.create('enqueteur', {
        codeEnqueteur: enqueteur.codeEnqueteur,
        passwordEnqueteur: formAuth.password,
        updated: 'true',
        nomEnqueteur: enqueteur.nomEnqueteur,
        prenomEnqueteur: enqueteur.prenomEnqueteur,
        codeControleur: enqueteur.codeControleur,
        nomControleur: enqueteur.nomControleur,
        prenomControleur: enqueteur.prenomControleur,
        contactControleur: enqueteur.contactControleur,
      });
    });
    for (let index = 0; index < loc.length; index++) {
      realm.write(() => {
        realm.create('localites', {
          codeLocalite: loc[index].codeLocalite,
          nomRegion: loc[index].nomRegion,
          nomProvince: loc[index].nomProvince,
          codeRegion: loc[index].codeRegion,
          codeProvince: loc[index].codeProvince,
          codeCommune: loc[index].codeCommune,
          nomCommune: loc[index].nomCommune,
          libelleLocalite: loc[index].libelleLocalite,
          zd: loc[index].zd,
          milieuResidence: 'Urbain',
          qouta: 0,
        });
      });
    }
    let men: any = [];
    for (let index = 0; index < loc.length; index++) {
      if (loc[index]['menagePreidentifies'] !== null) {
        for (
          let index2 = 0;
          index2 < loc[index]['menagePreidentifies'].length;
          index2++
        ) {
          men.push(loc[index]['menagePreidentifies'][index2]);
        }
      }
    }
    for (let index = 0; index < men.length; index++) {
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
    realm.close();
  };

  const loadFromSql = async () => {
    const key: any = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    let enq: any = [];
    let loc: any = [];
    let men: any = [];
    enq = realm.objects('enqueteur');
    if (enq.length > 0) {
      var newEnq = enq.filter(function (el: any) {
        return el.codeEnqueteur == formAuth.username;
      });
      if (newEnq.length > 0) {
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
        const enqJson = JSON.stringify(enq[0]);
        const newEnqJson = JSON.parse(enqJson);
        newEnqJson.localites = loc2;
        auth?.enqueteurCourantEdit(newEnqJson);
      }
    }
    realm.close();
  };

  const checkInSqlLite = async () => {
    const key: any = await getRealmKey2();
    let realm = new Realm({
      path: 'rsucollecte.realm',
      encryptionKey: new Uint8Array(key),
    });
    setLoadIng(true);
    let enq: any = [];
    let loc: any = [];
    let men: any = [];
    enq = realm.objects('enqueteur');
    if (enq.length > 0) {
      var newEnq = enq.filter(function (el: any) {
        return (
          (el.codeEnqueteur == formAuth.username &&
            el.passwordEnqueteur == formAuth.password) ||
          el.codeControleur == formAuth.username
        );
      });
      if (newEnq.length > 0) {
        if (newEnq[0].updated == 'false') {
          bol = 'updated';
        } else {
          if (newEnq[0].codeControleur == formAuth.username) {
            await AsyncStorage.setItem('profil', 'controleur');
          } else if (newEnq[0].codeEnqueteur == formAuth.username) {
            await AsyncStorage.setItem('profil', 'enqueteur');
          }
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
          const enqJson = JSON.stringify(enq[0]);
          const newEnqJson = JSON.parse(enqJson);
          newEnqJson.localites = loc2;
          auth?.enqueteurCourantEdit(newEnqJson);
          bol = 'true';
        }
      } else {
        bol = 'autre';
        setLoadIng(false);
        Alert.alert(
          'Accès refusé',
          "Vous essayez de vous connecter sur la tablette d'un autre enquêteur.",
        );
      }
    } else {
      bol = 'false';
    }
    realm.close();
    return bol;
  };

  const callServer = async () => {
    let response2: any;
    const secrets = await getSecrets();
    setLoadIng(true);
    const response = await AXIOS_INSTANCE.post(
      AXIOS_INSTANCE.defaults.baseURL + 'api/authenticate',
      JSON.stringify({
        password: secrets.password,
        rememberMe: true,
        username: secrets.username,
      }),
    ).catch(error => {
      if (error.response) {
        const splitError = error.response.data.detail.split('#');
        if (splitError[0] === 'SIG') {
          Alert.alert('Problème de connexion', splitError[1]);
        } else {
          Alert.alert('Échec', 'Échec de connexion au serveur');
        }
      } else {
        Alert.alert('Erreur', 'Réessayez plus tard');
      }
      setLoadIng(false);
    });
    if (response) {
      if (response.status == 200) {
        token = response.data.id_token;
        AXIOS_INSTANCE.defaults.headers.common.Authorization =
          'Bearer ' + token;
        response2 = await AXIOS_INSTANCE.post(
          AXIOS_INSTANCE.defaults.baseURL +
            'services/ciblagegeo/api/charger-donnees-enqueteur-urbain',
          JSON.stringify({login: formAuth.username, password: formAuth.password}),
        ).catch(error => {
          setLoadIng(false);
          if (error.response) {
            const splitError = error.response.data.detail.split('#');
            if (splitError[0] == 'SIG') {
              Alert.alert('Problème de connexion', splitError[1]);
            } else {
              Alert.alert('Échec', 'Échec de connexion au serveur');
            }
          } else {
            Alert.alert('Erreur', 'Réessayez plus tard');
          }
        });
      } else {
        setLoadIng(false);
      }
      if (response2) {
        if (response2.status == 200) {
          await AsyncStorage.setItem('username', formAuth.username);
          await AsyncStorage.setItem('oldPassword', formAuth.password);
          await AsyncStorage.setItem('profil', 'enqueteur');
          await AsyncStorage.setItem(
            'nomEnqueteur',
            response2.data['nomEnqueteur'],
          );
          await AsyncStorage.setItem(
            'nomControleur',
            response2.data['nomControleur'],
          );
          await AsyncStorage.setItem(
            'contactControleur',
            response2.data['contactControleur'],
          );
          await AsyncStorage.setItem(
            'prenomControleur',
            response2.data['prenomControleur'],
          );
          await AsyncStorage.setItem(
            'prenomEnqueteur',
            response2.data['prenomEnqueteur'],
          );
          const typePassage = response2.data['typePassage'];
          if (typePassage == 'UN') {
            await AsyncStorage.setItem('agence', 'ISSP');
          } else if (typePassage == 'DEUX') {
            await AsyncStorage.setItem('agence', 'INSD');
          }
          setLoadIng(false);
          const user = {...formAuth, token: token};
          auth?.login(user);
          notExistInSqlLite(response2.data);
          loadFromSql();
        } else {
          setLoadIng(false);
        }
      } else {
        setLoadIng(false);
      }
    } else {
      setLoadIng(false);
    }
  };

  const onSubmit = async (event: any) => {
    event.preventDefault();
    checkInSqlLite();
    setTimeout(() => {
      if (bol == 'false') {
        callServer();
      } else if (bol == 'updated') {
        setLoadIng(true);
        const user = {...formAuth, token: 'fggfg'};
        auth?.login(user);
        navigation.navigate('Mise à jour du mot de passe');
      } else if (bol == 'true') {
        setLoadIng(true);
        const user = {...formAuth, token: 'fggfg'};
        auth?.login(user);
        navigation.navigate('Règles et conditions');
      }
    }, 2000);
  };

  const isDisabled =
    !formAuth.username ||
    !formAuth.password ||
    formAuth.username.length < 4 ||
    formAuth.password.length < 4;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled">
        {/* Header band */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Image style={styles.logo} source={LOGO} />
          </View>
          <Text style={styles.appName}>RSU Collecte</Text>
          <Text style={styles.appVersion}>Registre Social Unique — Burkina Faso</Text>
        </View>

        {/* Card formulaire */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Connexion</Text>
          <Text style={styles.cardSubtitle}>
            Entrez vos identifiants pour accéder à l'application
          </Text>

          {loadIng && (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={COLORS.primary} size={24} />
              <Text style={styles.loadingText}>Connexion en cours…</Text>
            </View>
          )}

          {/* Username */}
          <View style={styles.fieldLabel}>
            <FontAwesome name="user-o" size={13} color={COLORS.primary} />
            <Text style={styles.labelText}>Nom d'utilisateur</Text>
          </View>
          <View style={styles.inputWrapper}>
            <FontAwesome
              name="user-circle-o"
              size={18}
              color={COLORS.primary}
              style={styles.inputIcon}
            />
            <TextInput
              autoCapitalize="none"
              style={styles.input}
              keyboardType="email-address"
              placeholder="ex: enqueteur01"
              placeholderTextColor={COLORS.textMuted}
              onChangeText={text =>
                onChangeText(text.toLowerCase().replace(/\s/g, ''), 'username')
              }
              value={formAuth?.username}
              autoCorrect={false}
            />
          </View>

          {/* Password */}
          <View style={[styles.fieldLabel, {marginTop: SPACING.md}]}>
            <FontAwesome name="lock" size={13} color={COLORS.primary} />
            <Text style={styles.labelText}>Mot de passe</Text>
          </View>
          <View style={styles.inputWrapper}>
            <FontAwesome
              name="lock"
              size={18}
              color={COLORS.primary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry={show}
              onChangeText={text => onChangeText(text, 'password')}
              value={formAuth?.password}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              onPress={() => {
                setShow(!show);
                setEye(!eye);
                setLock(!lock);
              }}
              style={styles.eyeBtn}>
              <AntDesign
                name={show ? 'eye' : 'eyeo'}
                size={20}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Bouton connexion */}
          <TouchableOpacity
            onPress={onSubmit}
            style={[styles.btn, isDisabled && styles.btnDisabled]}
            disabled={isDisabled}
            activeOpacity={0.85}>
            <FontAwesome
              name="sign-in"
              size={18}
              color={COLORS.white}
              style={{marginRight: 8}}
            />
            <Text style={styles.btnText}>Se connecter</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Ministère de la Famille et de la Solidarité{'\n'}Secrétariat Technique du RSU — Burkina Faso
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: COLORS.background},
  scroll: {flexGrow: 1, paddingBottom: SPACING.xl},

  // Header
  header: {
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.xl,
    borderBottomLeftRadius: RADIUS.xl,
    borderBottomRightRadius: RADIUS.xl,
  },
  logoContainer: {
    borderRadius: 55,
    ...SHADOWS.md,
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: COLORS.white,
    resizeMode: 'contain',
    backgroundColor: COLORS.white,
  },
  appName: {
    fontFamily: FONTS.Bold,
    fontSize: 26,
    color: COLORS.white,
    marginTop: SPACING.md,
    letterSpacing: 0.5,
  },
  appVersion: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 4,
    textAlign: 'center',
    paddingHorizontal: SPACING.lg,
  },

  // Card
  card: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginTop: -SPACING.lg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.lg,
  },
  cardTitle: {
    fontFamily: FONTS.Bold,
    fontSize: 20,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontFamily: FONTS.Regular,
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: SPACING.lg,
  },

  // Loading
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryFaded,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
  },
  loadingText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
  },

  // Fields
  fieldLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  labelText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginLeft: 6,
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
  eyeBtn: {padding: 4},

  // Bouton
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    height: 52,
    marginTop: SPACING.lg,
    ...SHADOWS.md,
  },
  btnDisabled: {
    backgroundColor: COLORS.textMuted,
    ...{shadowOpacity: 0, elevation: 0},
  },
  btnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 16,
    color: COLORS.white,
  },

  // Footer
  footer: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
});

export default LoginView;
