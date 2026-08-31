/*
React Native OCR component (single-file)
Features:
- Pick image from gallery or take a photo
- Run OCR using `react-native-text-recognition` (Google ML Kit under the hood)
- Clean, modern UI with buttons, activity indicator, result display

INSTALLATION (bare React Native / not Expo):

# yarn
yarn add react-native-text-recognition react-native-image-picker @react-native-clipboard/clipboard

# or npm
npm install react-native-text-recognition react-native-image-picker @react-native-clipboard/clipboard

# iOS
cd ios && pod install && cd ..

# Android: ensure AndroidX and ML Kit dependencies are allowed (the OCR library links ML Kit automatically)

PERMISSIONS:
- Android: CAMERA, READ_EXTERNAL_STORAGE (ImagePicker handles runtime requests but declare in AndroidManifest.xml)
- iOS: NSCameraUsageDescription, NSPhotoLibraryUsageDescription in Info.plist

If you want a simplified Expo flow, tell me and I'll adapt this for Expo + `expo-camera` + `expo-image-picker`.
*/

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
  Share,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import TextRecognition from 'react-native-text-recognition';
import { PermissionsAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
//import Clipboard from '@react-native-clipboard/clipboard';

export default function ReactNativeOCRRID() {
  const [imageUri, setImageUri] = useState(null);
  const [ocrLines, setOcrLines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState("");

  async function requestCameraPermission() {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Permission caméra',
        message: 'L’application a besoin d’accéder à la caméra.',
        buttonNeutral: 'Plus tard',
        buttonNegative: 'Annuler',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    return false;
  }
}
  const pickFromGallery = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      storageOptions: { skipBackup: true, path: 'images' },
    };

    launchCamera(options, async (response) => {
    if (response.didCancel) return;
    if (response.errorCode) {
      Alert.alert('Erreur', response.errorMessage);
      return;
    }

    const uri = response.assets?.[0]?.uri;
    if (!uri) return;

    setImageUri(uri);
    await runOCR(uri);
  });
  };

 const takePhoto = async () => {
     const ok = await requestCameraPermission();
  if (!ok) return;
  const options = {
    mediaType: 'photo',
    saveToPhotos: true,
    quality: 0.8,
  };

  launchCamera(options, async (response) => {
    if (response.didCancel) return;
    if (response.errorCode) {
      Alert.alert('Erreur', response.errorMessage);
      console.log(response)
      return;
    }

    const uri = response.assets?.[0]?.uri;

  
    if (!uri) return;

    setImageUri(uri);
    await runOCR(uri);
  });
};

  const runOCR = async (uri) => {
    try {
      setLoading(true);
      setOcrLines([]);
      // TextRecognition.recognize accepts a local file path/uri
      const result = await TextRecognition.recognize(uri);
      const cleaned = result.map(item => item.replace(/\s+/g, ""));

      const regex = /\b(\d{10}|\d{29})\b/g;

      const allText = cleaned.join(" ");
      
      
      const matches = allText.match(regex);
        console.log("Resultat=====> ",matches)
      // result is an array of strings (lines or blocks) depending on implementation
      //setOcrLines(matches[1]);
       setData(matches[0])
      await AsyncStorage.setItem("wurijustificatif", matches[0]);
       
    } catch (e) {
      console.warn('OCR error', e);
      Alert.alert('Erreur OCR', String(e));
    } finally {
      setLoading(false);
    }
  };

  /*const copyAll = () => {
    const text = ocrLines.join('\n');
    Clipboard.setString(text);
    Alert.alert('Copié', 'Le texte a été copié dans le presse-papiers');
  };*/

  const shareAll = async () => {
    try {
      const text = ocrLines.join('\n');
      await Share.share({ message: text });
    } catch (e) {
      console.warn(e);
    }
  };

  const clearAll = () => {
    setImageUri(null);
    setOcrLines([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>OCR — Extraction du RID</Text>

      <View style={styles.card}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="contain" />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Aucune image capturée</Text>
          </View>
        )}

        <View style={styles.buttonsRow}>
          {/*<TouchableOpacity style={styles.btn} onPress={pickFromGallery}>
            <Text style={styles.btnText}>Galerie</Text>
          </TouchableOpacity>*/}
          <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={takePhoto}>
            <Text style={[styles.btnText, styles.btnPrimaryText]}>Prendre une photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn,{backgroundColor:'red'}]} onPress={clearAll}>
            <Text style={styles.btnText}>Effacer</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.resultCard}>
        <View style={styles.resultHeader}>
          <Text style={styles.resultTitle}>Résultats OCR</Text>
          <View style={styles.toolButtons}>
           {/* <TouchableOpacity onPress={copyAll} disabled={ocrLines.length === 0}>
              <Text style={[styles.toolText, ocrLines.length === 0 && styles.disabledText]}>Copier</Text>
            </TouchableOpacity>*/}
            {/*<TouchableOpacity onPress={shareAll} disabled={ocrLines.length === 0}>
              <Text style={[styles.toolText, ocrLines.length === 0 && styles.disabledText]}>Partager</Text>
            </TouchableOpacity>*/}
          </View>
        </View>

          <ScrollView style={styles.resultScroll} contentContainerStyle={{ padding: 12 }}>
                  {loading ? (
                    <View style={{ alignItems: 'center', padding: 20 }}>
                      <ActivityIndicator size="large" />
                      <Text style={{ marginTop: 8 }}>Analyse en cours...</Text>
                    </View>
                  ) : data.length?(<Text style={styles.ocrLine} selectable>
                        {data}
                      </Text>) : (
                    <Text style={styles.noResult}>Aucun texte détecté. Prenez une photo.</Text>
                  )}
                </ScrollView>
      </View>

      <Text style={styles.footer}>Astuce : prenez une photo claire, évitez les ombres et les flous.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
    padding: 16,
    paddingTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  placeholder: {
    height: 220,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#94A3B8',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  btnText: {
    color: 'white',
    fontWeight: '600',
    fontSize:20
  },
  btnPrimary: {
    backgroundColor: '#0000ff',
    borderColor: '#0000ff',
  },
  btnPrimaryText: {
    color: 'white',
  },
  resultCard: {
    marginTop: 14,
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 14,
    overflow: 'hidden',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  resultTitle: {
    fontWeight: '700',
  },
  toolButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  toolText: {
    marginLeft: 12,
    color: '#0F172A',
    fontWeight: '600',
  },
  disabledText: {
    color: '#94A3B8',
  },
  resultScroll: {
    flex: 1,
  },
  ocrLine: {
    marginBottom: 8,
    fontSize: 16,
    color: '#0F172A',
  },
  noResult: {
    color: '#94A3B8',
    padding: 8,
  },
  footer: {
    textAlign: 'center',
    marginTop: 10,
    color: '#475569',
  },
});
