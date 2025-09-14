import apiClient from './api';

const productApi = {
  async getAll(params = {}) {
    const res = await apiClient.get('/admin/products', { params });
    return res.data;
  },
  async getById(productId) {
    const res = await apiClient.get(`/products/${productId}`);
    return res.data;
  },
  async add(productPayload) {
    const res = await apiClient.post('/admin/products', productPayload);
    return res.data;
  },
  async update(productId, productPayload) {
    const res = await apiClient.put(`/admin/products/${productId}`, productPayload);
    return res.data;
  },
  async remove(productId) {
    const res = await apiClient.delete(`/admin/products/${productId}`);
    return res.data;
  }
};

export default productApi;


