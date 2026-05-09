import { productApi } from '../utils/axios';

export const productService = {
  getAllProducts: () => productApi.get('/products'),
  getProductById: (id) => productApi.get(`/products/${id}`),
};
