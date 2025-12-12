import axios from 'axios';

// Update this URL after deploying to Render
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000' 
  : 'https://your-app.onrender.com'; // Replace with your Render URL

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  config => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  error => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  },
);

// Response interceptor
api.interceptors.response.use(
  response => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  error => {
    console.error('API Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  },
);

/**
 * Fetch all filters from backend
 * @returns {Promise<Array>} Array of filter configurations
 */
export const fetchFilters = async () => {
  try {
    const response = await api.get('/api/filters');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching filters:', error);
    // Return fallback filters if API fails
    return getFallbackFilters();
  }
};

/**
 * Fetch a specific filter by ID
 * @param {string} filterId - Filter ID
 * @returns {Promise<Object>} Filter configuration
 */
export const fetchFilterById = async filterId => {
  try {
    const response = await api.get(`/api/filters/${filterId}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching filter ${filterId}:`, error);
    throw error;
  }
};

/**
 * Health check
 * @returns {Promise<Object>} Health status
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

/**
 * Fallback filters for offline mode
 */
const getFallbackFilters = () => {
  return [
    {
      id: 'original',
      name: 'Original',
      type: 'none',
      parameters: {},
    },
    {
      id: 'blackwhite',
      name: 'Black & White',
      type: 'grayscale',
      parameters: {amount: 1.0},
    },
    {
      id: 'sepia',
      name: 'Sepia',
      type: 'sepia',
      parameters: {amount: 0.8},
    },
    {
      id: 'vintage',
      name: 'Vintage',
      type: 'vintage',
      parameters: {
        brightness: 1.1,
        contrast: 1.2,
        saturation: 0.8,
      },
    },
    {
      id: 'warm',
      name: 'Warm',
      type: 'temperature',
      parameters: {temperature: 1.2},
    },
  ];
};

export default api;
