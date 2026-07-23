import axiosClient from './axiosClient';

export const ngoApi = {
  getAllNgos: async (params) => {
    const response = await axiosClient.get('/ngos', { params });
    return response.data;
  },
  
  getNgo: async (id) => {
    const response = await axiosClient.get(`/ngos/${id}`);
    return response.data;
  },
  
  getCompletedDonations: async (id, params) => {
    const response = await axiosClient.get(`/ngos/${id}/completed-donations`, { params });
    return response.data;
  }
};
