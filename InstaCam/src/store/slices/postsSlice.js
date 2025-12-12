import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {getAllPosts, addPost as addPostToDb, deletePost as deletePostFromDb} from '../../services/database';

// Async thunks
export const loadPosts = createAsyncThunk('posts/loadPosts', async () => {
  const posts = await getAllPosts();
  return posts;
});

export const addPost = createAsyncThunk('posts/addPost', async postData => {
  const id = await addPostToDb(postData);
  return {id, ...postData, timestamp: Date.now()};
});

export const removePost = createAsyncThunk('posts/removePost', async postId => {
  await deletePostFromDb(postId);
  return postId;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      // Load posts
      .addCase(loadPosts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add post
      .addCase(addPost.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })
      .addCase(addPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Remove post
      .addCase(removePost.fulfilled, (state, action) => {
        state.items = state.items.filter(post => post.id !== action.payload);
      });
  },
});

export const {clearError} = postsSlice.actions;
export default postsSlice.reducer;
