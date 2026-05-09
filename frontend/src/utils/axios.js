import axios from 'axios';

const createInstance = (baseURL) => {
  const instance = axios.create({
    baseURL,
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Response interceptor for consistent error handling
  instance.interceptors.response.use(
    (response) => response.data,
    (error) => {
      console.error(`API Error [${baseURL}]:`, error.response?.data || error.message);
      return Promise.reject(error.response?.data || error.message);
    }
  );

  return instance;
};

export const productApi = createInstance(import.meta.env.VITE_API_PRODUCT_URL);
export const cartApi = createInstance(import.meta.env.VITE_API_CART_URL);
export const orderApi = createInstance(import.meta.env.VITE_API_ORDER_URL);
export const inventoryApi = createInstance(import.meta.env.VITE_API_INVENTORY_URL);
