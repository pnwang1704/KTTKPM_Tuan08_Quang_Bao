import { inventoryApi } from '../utils/axios';

export const inventoryService = {
  getStock: (productId) => inventoryApi.get(`/stock/${productId}`),
  decreaseStock: (productId, quantity) => 
    inventoryApi.post('/stock/decrease', { productId, quantity }),
};
