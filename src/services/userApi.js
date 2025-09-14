import apiClient from './api';

const userApi = {
  // Auth
  async login(credentials) {
    const res = await apiClient.post('/auth/login', credentials);
    return res.data;
  },
  async getProfile(email) {
    const res = await apiClient.get('/auth/profile', { params: { email } });
    return res.data;
  },
  // Users (admin or self-service endpoints depending on backend)
  async getAll() {
    const res = await apiClient.get('/admin/users');
    return res.data;
  },

  // Password update
  async updatePassword(email, payload) {
    const res = await apiClient.post('/auth/password', payload, { params: { email } });
    return res.data;
  },

  // Addresses
  async getAddresses(email) {
    const res = await apiClient.get('/addresses', { params: { email } });
    return res.data;
  },
  async addAddress(email, address) {
    const res = await apiClient.post('/addresses', address, { params: { email } });
    return res.data;
  },
  async updateAddress(email, id, address) {
    const res = await apiClient.put(`/addresses/${id}`, address, { params: { email } });
    return res.data;
  },
  async deleteAddress(email, id) {
    const res = await apiClient.delete(`/addresses/${id}`, { params: { email } });
    return res.status;
  }
};

export default userApi;


