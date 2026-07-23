import axiosClient from './axiosClient';

export const analyticsApi = {
  getDonorAnalytics: async (params) => {
    const response = await axiosClient.get('/analytics/donor', { params });
    return response.data;
  },
  
  getNgoAnalytics: async (params) => {
    const response = await axiosClient.get('/analytics/ngo', { params });
    return response.data;
  },
  
  getAdminAnalytics: async (params) => {
    const response = await axiosClient.get('/analytics/admin', { params });
    return response.data;
  },
  
  exportData: async (params) => {
    const response = await axiosClient.get('/analytics/export', { params, responseType: 'blob' });
    return response.data;
  }
};
