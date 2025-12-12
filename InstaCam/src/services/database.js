import SQLite from 'react-native-sqlite-storage';

SQLite.DEBUG(true);
SQLite.enablePromise(true);

const DATABASE_NAME = 'InstaCam.db';
const DATABASE_VERSION = '1.0';
const DATABASE_DISPLAY_NAME = 'InstaCam Database';
const DATABASE_SIZE = 200000;

let db;

/**
 * Initialize database and create tables
 */
export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabase({
      name: DATABASE_NAME,
      location: 'default',
    });

    console.log('Database opened successfully');

    // Create posts table
    await db.executeSql(
      `CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        uri TEXT NOT NULL,
        thumbnail TEXT,
        filters TEXT,
        brightness REAL DEFAULT 0,
        contrast REAL DEFAULT 0,
        rotation INTEGER DEFAULT 0,
        timestamp INTEGER NOT NULL,
        edited INTEGER DEFAULT 0
      )`,
    );

    console.log('Posts table created successfully');
    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

/**
 * Get database instance
 */
export const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase first.');
  }
  return db;
};

/**
 * Add a new post
 */
export const addPost = async post => {
  try {
    const {type, uri, thumbnail, filters, brightness, contrast, rotation, edited} = post;
    const timestamp = Date.now();

    const result = await db.executeSql(
      `INSERT INTO posts (type, uri, thumbnail, filters, brightness, contrast, rotation, timestamp, edited)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        type,
        uri,
        thumbnail || null,
        JSON.stringify(filters || []),
        brightness || 0,
        contrast || 0,
        rotation || 0,
        timestamp,
        edited ? 1 : 0,
      ],
    );

    console.log('Post added successfully:', result[0].insertId);
    return result[0].insertId;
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
    const results = await db.executeSql('SELECT * FROM posts ORDER BY timestamp DESC');
    const posts = [];

    for (let i = 0; i < results[0].rows.length; i++) {
      const row = results[0].rows.item(i);
      posts.push({
        ...row,
        filters: JSON.parse(row.filters || '[]'),
        edited: row.edited === 1,
      });
    }

    console.log(`Retrieved ${posts.length} posts from database`);
    return posts;
  } catch (error) {
    console.error('Error getting posts:', error);
    throw error;
  }
};

/**
 * Get post by ID
 */
export const getPostById = async id => {
  try {
    const results = await db.executeSql('SELECT * FROM posts WHERE id = ?', [id]);

    if (results[0].rows.length === 0) {
      return null;
    }

    const row = results[0].rows.item(0);
    return {
      ...row,
      filters: JSON.parse(row.filters || '[]'),
      edited: row.edited === 1,
    };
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
    const {filters, brightness, contrast, rotation, edited} = updates;

    await db.executeSql(
      `UPDATE posts 
       SET filters = ?, brightness = ?, contrast = ?, rotation = ?, edited = ?
       WHERE id = ?`,
      [
        JSON.stringify(filters || []),
        brightness || 0,
        contrast || 0,
        rotation || 0,
        edited ? 1 : 0,
        id,
      ],
    );

    console.log('Post updated successfully:', id);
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
    await db.executeSql('DELETE FROM posts WHERE id = ?', [id]);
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
    await db.executeSql('DELETE FROM posts');
    console.log('All posts deleted successfully');
  } catch (error) {
    console.error('Error deleting all posts:', error);
    throw error;
  }
};

/**
 * Close database
 */
export const closeDatabase = async () => {
  if (db) {
    await db.close();
    console.log('Database closed');
    db = null;
  }
};
