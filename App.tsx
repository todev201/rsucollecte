/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {NavigationContainer} from '@react-navigation/native';
import React, { useEffect } from 'react';
import MainNavigation from './src/navigations/MainNavigation';
import { AuthProvider } from './src/utilities/context/authContext';
import InactivityProvider from './Session';
import { saveSecrets } from './src/utilities/secret';
import { Buffer } from 'buffer';
import { CustomAlertHost } from './src/components/ui/CustomAlert';

function App(): JSX.Element {
   const keyBytes = [101, 67, 218, 217, 230, 48, 193, 238, 131, 255, 1, 46, 8, 211, 12, 36, 88, 199, 46, 223, 227, 89, 133, 118, 223, 210, 146, 26, 203, 124, 166, 230, 100, 236, 87, 161, 150, 169, 69, 248, 235, 140, 53, 222, 99, 112, 202, 34, 108, 221, 57, 19, 141, 239, 2, 232, 185, 61, 2, 159, 156, 91, 166, 250];

// Conversion en Base64

  const base64Key = Buffer.from(keyBytes).toString("base64");

   useEffect(() => {
   //Realm.deleteFile({ path: "rsucollecte.realm" }); <InactivityProvider> </InactivityProvider>
    const storeSecrets = async () => {
      await saveSecrets(
        "collecte",
        "DKDV7mVAQk+--n&",
        "U2FsdGVkX1+4554hfhhf6787htfdtdtyddgcg",
        base64Key
      );
      console.log("Secrets saved!");
    };

    storeSecrets();
  }, []);
  return (
    <AuthProvider>
      <NavigationContainer>
        <MainNavigation />
      </NavigationContainer>
      <CustomAlertHost />
    </AuthProvider>
  );
}

export default App;
