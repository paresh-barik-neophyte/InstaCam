import React, {useState} from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import Video from 'react-native-video';
import {colors, spacing, typography, borderRadius} from '../theme';

const {width} = Dimensions.get('window');
const POST_WIDTH = width;

const PostCard = ({post}) => {
  const [paused, setPaused] = useState(true);
  const isVideo = post.type === 'video';

  const formatTimestamp = timestamp => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <View style={styles.container}>
      {/* Post Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <Text style={styles.username}>You</Text>
        </View>
        <Text style={styles.timestamp}>{formatTimestamp(post.timestamp)}</Text>
      </View>

      {/* Post Media */}
      <View style={styles.mediaContainer}>
        {isVideo ? (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setPaused(!paused)}>
            <Video
              source={{uri: post.uri}}
              style={styles.media}
              resizeMode="cover"
              paused={paused}
              repeat
            />
            {paused && (
              <View style={styles.playButton}>
                <Text style={styles.playIcon}>▶️</Text>
              </View>
            )}
          </TouchableOpacity>
        ) : (
          <Image source={{uri: post.uri}} style={styles.media} resizeMode="cover" />
        )}
      </View>

      {/* Post Footer */}
      {post.edited && (
        <View style={styles.footer}>
          <Text style={styles.editedBadge}>✨ Edited</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    marginBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.round,
    backgroundColor: colors.backgroundTertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  avatarText: {
    fontSize: 16,
  },
  username: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  timestamp: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  mediaContainer: {
    width: POST_WIDTH,
    height: POST_WIDTH,
    backgroundColor: colors.backgroundSecondary,
  },
  media: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -30}, {translateY: -30}],
    width: 60,
    height: 60,
    borderRadius: borderRadius.round,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 24,
  },
  footer: {
    padding: spacing.md,
  },
  editedBadge: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
});

export default PostCard;
