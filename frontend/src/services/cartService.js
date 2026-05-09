import { cartApi } from '../utils/axios';

export const cartService = {
  getCart: (userId) => cartApi.get(`/cart/${userId}`),
  addToCart: (userId, productId, quantity = 1) => 
    cartApi.post('/cart/add', { userId, productId, quantity }),
};
