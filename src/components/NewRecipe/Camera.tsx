import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export function useTakePhoto(onCaptured: (uri: string) => void) {
  const [permission, requestPermission] = ImagePicker.useCameraPermissions();

  const takePhoto = async () => {
    let current = permission;

    if (!current?.granted) {
      if (!current || current.canAskAgain) {
        current = await requestPermission();
      }
    }

    if (!current?.granted) {
      Alert.alert(
        'Camera permission required',
        'Enable camera access in Settings to take a photo.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      onCaptured(result.assets[0].uri);
    }
  };

  return { takePhoto, permission };
}