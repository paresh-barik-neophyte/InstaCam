import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/native';
import {addPost} from '../store/slices/postsSlice';
import {colors, spacing, typography, borderRadius} from '../theme';

const {width, height} = Dimensions.get('window');
const IMAGE_SIZE = width;

const ImageEditorScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  
  const {imageUri} = route.params;
  const filters = useSelector(state => state.filters.items);
  
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [saving, setSaving] = useState(false);

  const handleFilterSelect = filter => {
    setSelectedFilter(filter);
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      // Create post object
      const post = {
        type: 'image',
        uri: imageUri,
        filters: selectedFilter ? [selectedFilter.id] : [],
        brightness,
        contrast,
        rotation,
        edited: selectedFilter !== null || brightness !== 0 || contrast !== 0 || rotation !== 0,
      };

      // Add to database via Redux
      await dispatch(addPost(post)).unwrap();

      Alert.alert('Success', 'Post created successfully!', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Home'),
        },
      ]);
    } catch (error) {
      console.error('Error saving post:', error);
      Alert.alert('Error', 'Failed to save post');
    } finally {
      setSaving(false);
    }
  };

  const renderFilterItem = filter => (
    <TouchableOpacity
      key={filter.id}
      style={[
        styles.filterItem,
        selectedFilter?.id === filter.id && styles.filterItemSelected,
      ]}
      onPress={() => handleFilterSelect(filter)}
      activeOpacity={0.7}>
      <View style={styles.filterPreview}>
        <Image source={{uri: imageUri}} style={styles.filterThumbnail} />
      </View>
      <Text
        style={[
          styles.filterName,
          selectedFilter?.id === filter.id && styles.filterNameSelected,
        ]}>
        {filter.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Photo</Text>
        <TouchableOpacity onPress={handleSave} disabled={saving}>
          {saving ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text style={styles.headerButtonPrimary}>Post</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Image Preview */}
        <View style={styles.imageContainer}>
          <Image
            source={{uri: imageUri}}
            style={[
              styles.image,
              {
                transform: [{rotate: `${rotation}deg`}],
              },
            ]}
            resizeMode="cover"
          />
        </View>

        {/* Filters Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Filters</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContainer}>
            {filters.map(renderFilterItem)}
          </ScrollView>
        </View>

        {/* Editing Tools */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Adjust</Text>
          
          <View style={styles.toolRow}>
            <Text style={styles.toolLabel}>Brightness</Text>
            <View style={styles.toolButtons}>
              <TouchableOpacity
                style={styles.toolButton}
                onPress={() => setBrightness(prev => Math.max(-100, prev - 10))}>
                <Text style={styles.toolButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.toolValue}>{brightness}</Text>
              <TouchableOpacity
                style={styles.toolButton}
                onPress={() => setBrightness(prev => Math.min(100, prev + 10))}>
                <Text style={styles.toolButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.toolRow}>
            <Text style={styles.toolLabel}>Contrast</Text>
            <View style={styles.toolButtons}>
              <TouchableOpacity
                style={styles.toolButton}
                onPress={() => setContrast(prev => Math.max(-100, prev - 10))}>
                <Text style={styles.toolButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.toolValue}>{contrast}</Text>
              <TouchableOpacity
                style={styles.toolButton}
                onPress={() => setContrast(prev => Math.min(100, prev + 10))}>
                <Text style={styles.toolButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.rotateButton} onPress={handleRotate}>
            <Text style={styles.rotateButtonText}>🔄 Rotate</Text>
          </TouchableOpacity>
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
  content: {
    flex: 1,
  },
  imageContainer: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  section: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  filtersContainer: {
    paddingVertical: spacing.sm,
  },
  filterItem: {
    marginRight: spacing.md,
    alignItems: 'center',
  },
  filterItemSelected: {
    opacity: 1,
  },
  filterPreview: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginBottom: spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  filterThumbnail: {
    width: '100%',
    height: '100%',
  },
  filterName: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  filterNameSelected: {
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  toolRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  toolLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
  },
  toolButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toolButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.round,
    backgroundColor: colors.backgroundTertiary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolButtonText: {
    fontSize: typography.fontSize.xl,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
  },
  toolValue: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    marginHorizontal: spacing.md,
    minWidth: 40,
    textAlign: 'center',
  },
  rotateButton: {
    backgroundColor: colors.backgroundTertiary,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  rotateButtonText: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
  },
});

export default ImageEditorScreen;
