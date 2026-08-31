import React from 'react';
import { View, Text } from 'react-native';
import QRCodeScanner from 'react-native-qrcode-scanner';

const Wuri = () => {
  const handleScan = (event:any) => {
    console.log('QR Code data',JSON.parse(event.data)["UIN"] );
    
    // Vous pouvez extraire les informations ici et les traiter comme nécessaire
  };

  return (
    <View style={{ flex: 1 }}>
      <QRCodeScanner
        onRead={handleScan}
        reactivate={true}
        showMarker={true}
        markerStyle={{ borderColor: 'red', borderRadius: 10 }}
      />
    </View>
  );
};

export default Wuri;
