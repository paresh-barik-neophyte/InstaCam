import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {fetchFilters} from '../../services/api';

// Async thunk to fetch filters from backend
export const loadFilters = createAsyncThunk('filters/loadFilters', async () => {
  const filters = await fetchFilters();
  return filters;
});

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    items: [],
    loading: false,
    error: null,
    lastFetched: null,
  },
  reducers: {
    clearError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFilters.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFilters.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.lastFetched = Date.now();
      })
      .addCase(loadFilters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {clearError} = filtersSlice.actions;
export default filtersSlice.reducer;
