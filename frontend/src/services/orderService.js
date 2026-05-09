import { orderApi } from '../utils/axios';

export const orderService = {
  checkout: (userId) => orderApi.post('/checkout', { userId }),
};
