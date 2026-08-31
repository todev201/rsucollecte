import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  PermissionsAndroid,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {launchCamera} from 'react-native-image-picker';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import useAuth from '../utilities/hook/useAuth';
import {getRealmKey2} from '../utilities/utilities';
import {COLORS, FONTS, RADIUS, SHADOWS, SPACING} from '../theme';

const SectionTree = () => {
  const auth = useAuth();
  const [binaryData, setBinaryData] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ─── CORRECTION DU BUG ───────────────────────────────────────────────────
  // La version précédente appelait getImage() sans attendre que getKey()
  // ait mis à jour le state (setState est asynchrone).
  // On résout maintenant la clé directement dans chaque opération Realm.
  // ─────────────────────────────────────────────────────────────────────────

  /** Charge la photo existante depuis Realm au montage du composant. */
  const loadExistingPhoto = async () => {
    try {
      setIsLoading(true);
      const key: any = await getRealmKey2();
      let realm = new Realm({
        path: 'rsucollecte.realm',
        encryptionKey: new Uint8Array(key),
      });
      const results: any = realm
        .objects('section3_2')
        .filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
        .filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`);

      if (results.length > 0 && results[0].photo?.length > 0) {
        const photoData = results[0].photo;
        setBinaryData(photoData);
        setHasPhoto(true);
        auth?.photoEdit(photoData);
      }
      realm.close();
    } catch (e) {
      console.warn('Erreur chargement photo :', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadExistingPhoto();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Enregistre ou met à jour la photo dans Realm. */
  const savePhotoToRealm = async (base64Data: string) => {
    try {
      const key: any = await getRealmKey2();
      let realm = new Realm({
        path: 'rsucollecte.realm',
        encryptionKey: new Uint8Array(key),
      });
      const results: any = realm
        .objects('section3_2')
        .filtered(`numeroMenage=='${auth?.menageCourant.code}'`)
        .filtered(`numeroOrdre=='${auth?.numeroOdreCourant}'`);

      if (results.length > 0) {
        realm.write(() => {
          results[0].photo = base64Data;
        });
      }
      realm.close();
    } catch (e) {
      console.warn('Erreur sauvegarde photo :', e);
    }
  };

  /** Supprime la photo (remet à vide). */
  const deletePhoto = async () => {
    Alert.alert('Supprimer la photo', 'Êtes-vous sûr de vouloir supprimer cette photo ?', [
      {text: 'Annuler', style: 'cancel'},
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          await savePhotoToRealm('');
          setBinaryData('');
          setHasPhoto(false);
          auth?.photoEdit('');
        },
      },
    ]);
  };

  /** Lance la caméra après vérification des permissions. */
  const requestCameraAndCapture = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Permission caméra',
          message: "L'application a besoin d'accéder à votre caméra.",
          buttonNeutral: 'Plus tard',
          buttonNegative: 'Refuser',
          buttonPositive: 'Autoriser',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        capturePhoto();
      } else {
        Alert.alert('Permission refusée', "Impossible d'accéder à la caméra.");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const capturePhoto = () => {
    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
        includeBase64: true,
        maxWidth: 1200,
        maxHeight: 1200,
        cameraType: 'back',
      },
      async response => {
        if (!response.didCancel && !response.errorCode) {
          const base64Data = response.assets?.[0]?.base64 ?? '';
          if (base64Data) {
            setBinaryData(base64Data);
            setHasPhoto(true);
            auth?.photoEdit(base64Data);
            await savePhotoToRealm(base64Data);
          }
        }
      },
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loaderBox}>
        <ActivityIndicator color={COLORS.primary} size="large" />
        <Text style={styles.loaderText}>Chargement de la photo…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Zone photo */}
      <View style={styles.photoBox}>
        {hasPhoto && binaryData ? (
          <Image
            style={styles.photo}
            source={{uri: `data:image/jpeg;base64,${binaryData}`}}
            resizeMode="cover"
          />
        ) : (
          /* Placeholder si pas de photo */
          <View style={styles.placeholder}>
            <FontAwesome name="user-circle-o" size={72} color={COLORS.border} />
            <Text style={styles.placeholderTitle}>Aucune photo</Text>
            <Text style={styles.placeholderSub}>
              Prenez la photo du chef de ménage
            </Text>
          </View>
        )}
      </View>

      {/* Boutons sous la photo */}
      {hasPhoto ? (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionBtn, {backgroundColor: COLORS.primary}]}
            onPress={requestCameraAndCapture}
            activeOpacity={0.85}>
            <FontAwesome name="camera" size={16} color={COLORS.white} />
            <Text style={styles.actionBtnText}>Reprendre</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, {backgroundColor: COLORS.error}]}
            onPress={deletePhoto}
            activeOpacity={0.85}>
            <FontAwesome name="trash-o" size={16} color={COLORS.white} />
            <Text style={styles.actionBtnText}>Supprimer</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.captureBtn}
          onPress={requestCameraAndCapture}
          activeOpacity={0.85}>
          <FontAwesome
            name="camera"
            size={18}
            color={COLORS.white}
            style={{marginRight: 8}}
          />
          <Text style={styles.captureBtnText}>Prendre la photo</Text>
        </TouchableOpacity>
      )}

      {/* Indicateur photo enregistrée */}
      {hasPhoto && (
        <View style={styles.successRow}>
          <AntDesign name="checkcircle" size={16} color={COLORS.accent} />
          <Text style={styles.successText}>Photo enregistrée avec succès</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: SPACING.md,
  },

  // Photo
  photoBox: {
    width: 220,
    height: 220,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
    width: '100%',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    flex: 1,
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  actionBtnText: {
    fontFamily: FONTS.Medium,
    fontSize: 14,
    color: COLORS.white,
    marginLeft: 6,
  },

  // Placeholder
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  placeholderTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
  placeholderSub: {
    fontFamily: FONTS.Regular,
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },

  // Bouton capture
  captureBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    height: 50,
    width: '90%',
    ...SHADOWS.md,
  },
  captureBtnText: {
    fontFamily: FONTS.SemiBold,
    fontSize: 15,
    color: COLORS.white,
  },

  // Succès
  successRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
    backgroundColor: COLORS.accentLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  successText: {
    fontFamily: FONTS.Medium,
    fontSize: 13,
    color: COLORS.accent,
    marginLeft: 6,
  },

  // Loader
  loaderBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  loaderText: {
    fontFamily: FONTS.Regular,
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: SPACING.sm,
  },
});

export default SectionTree;
