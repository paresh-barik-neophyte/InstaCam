import {PermissionsAndroid, Platform} from 'react-native';

/**
 * Request camera permission on Android
 */
export const requestCameraPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'InstaCam needs access to your camera to take photos',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Camera permission error:', err);
      return false;
    }
  }
  return true; // iOS permissions handled via Info.plist
};

/**
 * Request storage/media permissions on Android
 */
export const requestStoragePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      ];

      // Android 13+ uses different permissions
      if (Platform.Version >= 33) {
        permissions.push(
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
        );
      }

      const results = await PermissionsAndroid.requestMultiple(permissions);
      
      // Check if at least one permission was granted
      return Object.values(results).some(
        result => result === PermissionsAndroid.RESULTS.GRANTED,
      );
    } catch (err) {
      console.warn('Storage permission error:', err);
      return false;
    }
  }
  return true;
};

/**
 * Request all necessary permissions
 */
export const requestAllPermissions = async () => {
  const cameraGranted = await requestCameraPermission();
  const storageGranted = await requestStoragePermission();
  return cameraGranted && storageGranted;
};
