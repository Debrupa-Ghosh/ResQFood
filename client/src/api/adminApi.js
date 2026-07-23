import axiosClient from './axiosClient';

export const adminApi = {
  getStats: async () => {
    const response = await axiosClient.get('/admin/stats');
    return response.data;
  },
  
  getUsers: async (params) => {
    const response = await axiosClient.get('/admin/users', { params });
    return response.data;
  },
  
  verifyNgo: async (id, data) => {
    const response = await axiosClient.put(`/admin/ngos/${id}/verify`, data);
    return response.data;
  },
  
  blockUser: async (id) => {
    const response = await axiosClient.put(`/admin/users/${id}/block`);
    return response.data;
  },
  
  deleteUser: async (id) => {
    const response = await axiosClient.delete(`/admin/users/${id}`);
    return response.data;
  },
  
  getAllDonations: async (params) => {
    const response = await axiosClient.get('/admin/donations', { params });
    return response.data;
  },
  
  getAdminLogs: async (params) => {
    const response = await axiosClient.get('/admin/logs', { params });
    return response.data;
  }
};
