import apiClient from './api';

const cartApi = {
  async getCart(email) {
    const res = await apiClient.get('/cart', { params: { email } });
    return res.data;
  },
  async add(email, { productId, quantity = 1 }) {
    const res = await apiClient.post('/cart/add', { productId, quantity }, { params: { email } });
    return res.data;
  },
  async update(email, { productId, quantity }) {
    const res = await apiClient.post('/cart/update', { productId, quantity }, { params: { email } });
    return res.data;
  },
  async remove(email, { productId }) {
    const res = await apiClient.post('/cart/remove', { productId }, { params: { email } });
    return res.status;
  }
};

export default cartApi;


