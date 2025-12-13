import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {useNavigation} from '@react-navigation/native';
import {requestCameraPermission, requestStoragePermission} from '../utils/permissions';
import {colors, spacing, typography, borderRadius} from '../theme';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const handleImageUpload = () => {
    Alert.alert(
      'Upload Image',
      'Choose an option',
      [
        {
          text: 'Take Photo',
          onPress: () => openCamera('photo'),
        },
        {
          text: 'Choose from Gallery',
          onPress: () => openGallery('photo'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      {cancelable: true},
    );
  };

  const handleVideoUpload = () => {
    Alert.alert(
      'Upload Video',
      'Choose an option',
      [
        {
          text: 'Record Video',
          onPress: () => openCamera('video'),
        },
        {
          text: 'Choose from Gallery',
          onPress: () => openGallery('video'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      {cancelable: true},
    );
  };

  const openCamera = async mediaType => {
    // Request camera permission first
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Camera permission is required to take photos and videos. Please enable it in Settings.',
      );
      return;
    }

    const options = {
      mediaType,
      quality: 1,
      saveToPhotos: true,
    };

    try {
      const result = await launchCamera(options);
      if (result.assets && result.assets[0]) {
        handleMediaSelected(result.assets[0], mediaType);
      }
    } catch (error) {
      console.error('Camera error:', error);
      Alert.alert('Error', 'Failed to open camera');
    }
  };

  const openGallery = async mediaType => {
    // Request storage permission first
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Storage permission is required to access your photos and videos. Please enable it in Settings.',
      );
      return;
    }

    const options = {
      mediaType,
      quality: 1,
    };

    try {
      const result = await launchImageLibrary(options);
      if (result.assets && result.assets[0]) {
        handleMediaSelected(result.assets[0], mediaType);
      }
    } catch (error) {
      console.error('Gallery error:', error);
      Alert.alert('Error', 'Failed to open gallery');
    }
  };

  const handleMediaSelected = (media, type) => {
    if (type === 'photo') {
      // Navigate to image editor
      navigation.navigate('ImageEditor', {imageUri: media.uri});
    } else {
      // Navigate to video preview
      navigation.navigate('VideoPreview', {videoUri: media.uri});
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.username}>Your Profile</Text>
          <Text style={styles.bio}>Create amazing content with InstaCam</Text>
        </View>

        {/* Upload Buttons Section */}
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>Create New Post</Text>

          <TouchableOpacity
            style={styles.uploadButton}
            onPress={handleImageUpload}
            activeOpacity={0.7}>
            <View style={styles.buttonIcon}>
              <Text style={styles.iconEmoji}>📷</Text>
            </View>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonTitle}>Upload Image</Text>
              <Text style={styles.buttonSubtitle}>
                Take a photo or choose from gallery
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.uploadButton}
            onPress={handleVideoUpload}
            activeOpacity={0.7}>
            <View style={styles.buttonIcon}>
              <Text style={styles.iconEmoji}>🎥</Text>
            </View>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonTitle}>Upload Video</Text>
              <Text style={styles.buttonSubtitle}>
                Record a video or choose from gallery
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoText}>
            ✨ Apply 28+ Instagram-style filters
          </Text>
          <Text style={styles.infoText}>
            🎨 Edit brightness, contrast, and rotation
          </Text>
          <Text style={styles.infoText}>
            📱 All posts saved locally with SQLite
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.round,
    backgroundColor: colors.backgroundTertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarEmoji: {
    fontSize: 48,
  },
  username: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  bio: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  uploadSection: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  buttonIcon: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  iconEmoji: {
    fontSize: 28,
  },
  buttonContent: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  buttonSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  arrow: {
    fontSize: 32,
    color: colors.textTertiary,
    fontWeight: '300',
  },
  infoSection: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
  },
  infoText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
});

export default ProfileScreen;
