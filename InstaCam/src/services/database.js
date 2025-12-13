import AsyncStorage from '@react-native-async-storage/async-storage';

const POSTS_KEY = '@InstaCam:posts';

/**
 * Initialize database (AsyncStorage doesn't need initialization)
 */
export const initDatabase = async () => {
  try {
    console.log('Database initialized (using AsyncStorage)');
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

/**
 * Get database instance (not needed for AsyncStorage)
 */
export const getDatabase = () => {
  return true;
};

/**
 * Add a new post
 */
export const addPost = async post => {
  try {
    const timestamp = Date.now();
    const newPost = {
      id: timestamp,
      ...post,
      timestamp,
    };

    // Get existing posts
    const posts = await getAllPosts();
    
    // Add new post at the beginning
    posts.unshift(newPost);
    
    // Save back to storage
    await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));

    console.log('Post added successfully:', newPost.id);
    return newPost.id;
  } catch (error) {
    console.error('Error adding post:', error);
    throw error;
  }
};

/**
 * Get all posts
 */
export const getAllPosts = async () => {
  try {
    const postsJson = await AsyncStorage.getItem(POSTS_KEY);
    const posts = postsJson ? JSON.parse(postsJson) : [];

    console.log(`Retrieved ${posts.length} posts from storage`);
    return posts;
  } catch (error) {
    console.error('Error getting posts:', error);
    return [];
  }
};

/**
 * Get post by ID
 */
export const getPostById = async id => {
  try {
    const posts = await getAllPosts();
    return posts.find(post => post.id === id) || null;
  } catch (error) {
    console.error('Error getting post by ID:', error);
    throw error;
  }
};

/**
 * Update a post
 */
export const updatePost = async (id, updates) => {
  try {
    const posts = await getAllPosts();
    const index = posts.findIndex(post => post.id === id);

    if (index !== -1) {
      posts[index] = {...posts[index], ...updates};
      await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
      console.log('Post updated successfully:', id);
    }
  } catch (error) {
    console.error('Error updating post:', error);
    throw error;
  }
};

/**
 * Delete a post
 */
export const deletePost = async id => {
  try {
    const posts = await getAllPosts();
    const filteredPosts = posts.filter(post => post.id !== id);
    await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(filteredPosts));
    console.log('Post deleted successfully:', id);
  } catch (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
};

/**
 * Delete all posts
 */
export const deleteAllPosts = async () => {
  try {
    await AsyncStorage.removeItem(POSTS_KEY);
    console.log('All posts deleted successfully');
  } catch (error) {
    console.error('Error deleting all posts:', error);
    throw error;
  }
};

/**
 * Close database (not needed for AsyncStorage)
 */
export const closeDatabase = async () => {
  console.log('Database closed (AsyncStorage)');
};
