import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/native';
import {addPost} from '../store/slices/postsSlice';
import {colors, spacing, typography} from '../theme';

const {width} = Dimensions.get('window');
const VIDEO_HEIGHT = width * 1.33;

const VideoPreviewScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  
  const {videoUri} = route.params;
  const [saving, setSaving] = useState(false);
  const [paused, setPaused] = useState(false);

  const handleSave = async () => {
    try {
      setSaving(true);
      
      // Create post object
      const post = {
        type: 'video',
        uri: videoUri,
        filters: [],
        brightness: 0,
        contrast: 0,
        rotation: 0,
        edited: false,
      };

      // Add to database via Redux
      await dispatch(addPost(post)).unwrap();

      Alert.alert('Success', 'Video posted successfully!', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Home'),
        },
      ]);
    } catch (error) {
      console.error('Error saving video:', error);
      Alert.alert('Error', 'Failed to save video');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preview Video</Text>
        <TouchableOpacity onPress={handleSave} disabled={saving}>
          {saving ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text style={styles.headerButtonPrimary}>Post</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.videoContainer}>
        <TouchableOpacity
          style={styles.videoTouchable}
          activeOpacity={0.9}
          onPress={() => setPaused(!paused)}>
          <Video
            source={{uri: videoUri}}
            style={styles.video}
            resizeMode="cover"
            paused={paused}
            repeat
            controls={false}
          />
          {paused && (
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>▶️</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Ready to Post?</Text>
        <Text style={styles.infoText}>
          Your video will be posted to your feed. Tap the video to play/pause.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerButton: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  headerButtonPrimary: {
    fontSize: typography.fontSize.md,
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  videoContainer: {
    width,
    height: VIDEO_HEIGHT,
    backgroundColor: colors.backgroundSecondary,
  },
  videoTouchable: {
    width: '100%',
    height: '100%',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -40}, {translateY: -40}],
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 32,
  },
  infoContainer: {
    padding: spacing.lg,
  },
  infoTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  infoText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});

export default VideoPreviewScreen;
