//import * as Keychain from 'react-native-keychain';
import { Buffer } from 'buffer';
import SInfo from 'react-native-sensitive-info';
// Noms de “services” séparés pour chaque secret
// Identifiants pour chaque donnée protégée
const SVC_USER = 'username';
const SVC_PASS = 'password';
const SVC_KEY  = 'secretKey';
const REALMKEY ='realm_encryption_key'


// Encapsule l’écriture (avec options de sécurité)
const options = {
  sharedPreferencesName: 'RSUCollecte', // Android
  keychainService: 'realm-key',          // iOS
  encrypt: true                               // toujours chiffrer
};

// Stocker une valeur sécurisée
export const setItem = async (key: string, value: string): Promise<void> => {
  try {
    await SInfo.setItem(key, value, options);
  } catch (error) {
    console.error(`Erreur lors du stockage de la clé ${key}:`, error);
    throw error;
  }
};

// Récupérer une valeur sécurisée
export const getItem = async (key: string): Promise<string | null> => {
  try {
    const value = await SInfo.getItem(key, options);
    return value || null;
  } catch (error) {
    console.error(`Erreur lors de la lecture de la clé ${key}:`, error);
    return null;
  }
};

export const saveSecrets = async (username: string, password: string, secretKey: string,realmkey:string) => {
  // Tu peux Base64-encoder si tu as des caractères spéciaux, mais ce n’est pas obligatoire.
  await setItem(SVC_USER, username);
  await setItem(SVC_PASS, password);
  await setItem(SVC_KEY,  secretKey);
  await setItem(REALMKEY,  realmkey);


 
};

export const getSecrets = async () => {
  const username  = await getItem(SVC_USER);
  const password  = await getItem(SVC_PASS);
  const secretKey = await getItem(SVC_KEY);
  const realmKey = await getItem(REALMKEY);
  return { username, password, secretKey,realmKey };
};


