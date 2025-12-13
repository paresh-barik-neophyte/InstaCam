import React, {useEffect} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {loadPosts} from '../store/slices/postsSlice';
import {loadFilters} from '../store/slices/filtersSlice';
import PostCard from '../components/PostCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import {colors} from '../theme';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const {items: posts, loading, error} = useSelector(state => state.posts);
  const {items: filters} = useSelector(state => state.filters);

  useEffect(() => {
    // Load posts from database
    dispatch(loadPosts());
    
    // Load filters from API if not already loaded
    if (filters.length === 0) {
      dispatch(loadFilters());
    }
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(loadPosts());
    dispatch(loadFilters());
  };

  const renderPost = ({item}) => <PostCard post={item} />;

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <EmptyState
        emoji="📸"
        title="No Posts Yet"
        message="Go to Profile and upload your first photo or video!"
      />
    );
  };

  if (loading && posts.length === 0) {
    return <LoadingState message="Loading your feed..." />;
  }

  if (error && posts.length === 0) {
    return (
      <ErrorState
        message={error}
        onRetry={handleRefresh}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={item => item.id?.toString() || Math.random().toString()}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={posts.length === 0 && styles.emptyContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  emptyContainer: {
    flex: 1,
  },
});

export default HomeScreen;
