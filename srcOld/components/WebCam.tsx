import React, { useState } from 'react';
import { View, Text, Image, Button } from 'react-native';
import ImagePicker from 'react-native-image-picker';
import { request, PERMISSIONS } from 'react-native-permissions';

const WebCam = () => {
  const [imageData, setImageData] = useState(null);

  const openCamera = async () => {
    const cameraPermission = await request(PERMISSIONS.ANDROID.CAMERA);
    if (cameraPermission === 'granted') {
      ImagePicker.launchCamera(
        {
          mediaType: 'photo',
          maxWidth: 300,
          maxHeight: 300,
        },
        (response) => {
          if (!response.didCancel && !response.error) {
            const base64Data = `data:${response.type};base64,${response.data}`;
            setImageData(base64Data);
          }
        }
      );
    } else {
      console.log('Camera permission denied');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {imageData ? (
        <Image source={{ uri: imageData }} style={{ width: 300, height: 300 }} />
      ) : (
        <Text>No image selected</Text>
      )}
      <Button title="Take Photo" onPress={openCamera} />
    </View>
  );
};

export default WebCam;
