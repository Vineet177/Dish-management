import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * SERVICE: API Communication
 * Handles all HTTP requests to the backend
 */

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

/**
 * Fetch all dishes
 */
export const fetchAllDishes = async () => {
  try {
    const response = await apiClient.get('/dishes');
    return response.data.data || response.data;
  } catch (error) {
    throw new Error(`Failed to fetch dishes: ${error.message}`);
  }
};

/**
 * Fetch single dish by ID
 */
export const fetchDishById = async (dishId) => {
  try {
    const response = await apiClient.get(`/dishes/${dishId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to fetch dish: ${error.message}`);
  }
};

/**
 * Toggle dish publish status
 */
export const toggleDishStatus = async (dishId) => {
  try {
    const response = await apiClient.post(`/dishes/toggle/${dishId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to toggle dish status: ${error.message}`);
  }
};

/**
 * Create new dish
 */
export const createDish = async (dishData) => {
  try {
    const response = await apiClient.post('/dishes', dishData);
    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to create dish: ${error.message}`);
  }
};

/**
 * Delete dish
 */
export const deleteDish = async (dishId) => {
  try {
    const response = await apiClient.delete(`/dishes/${dishId}`);
    return response.data;
  } catch (error) {
    throw new Error(`Failed to delete dish: ${error.message}`);
  }
};

/**
 * Populate initial data
 */
export const populateInitialData = async () => {
  try {
    const response = await apiClient.post('/dishes/data/populate');
    return response.data.data;
  } catch (error) {
    throw new Error(`Failed to populate data: ${error.message}`);
  }
};

/**
 * Check server health
 */
export const checkServerHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw new Error(`Server health check failed: ${error.message}`);
  }
};

export default apiClient;
