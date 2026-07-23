import axiosClient from './axiosClient';

export const donationApi = {
  createDonation: async (data) => {
    const response = await axiosClient.post('/donations', data);
    return response.data;
  },
  
  getDonations: async (params) => {
    const response = await axiosClient.get('/donations', { params });
    return response.data;
  },
  
  getDonation: async (id) => {
    const response = await axiosClient.get(`/donations/${id}`);
    return response.data;
  },
  
  getMyDonations: async (params) => {
    const response = await axiosClient.get('/donations/me', { params });
    return response.data;
  },
  
  getAvailableDonations: async (params) => {
    const response = await axiosClient.get('/donations/available', { params });
    return response.data;
  },
  
  getAcceptedDonations: async (params) => {
    const response = await axiosClient.get('/donations/accepted', { params });
    return response.data;
  },
  
  acceptDonation: async (id) => {
    const response = await axiosClient.post(`/donations/${id}/accept`);
    return response.data;
  },
  
  updateDonationStatus: async (id, status) => {
    const response = await axiosClient.put(`/donations/${id}/status`, { status });
    return response.data;
  },
  
  cancelDonation: async (id) => {
    const response = await axiosClient.post(`/donations/${id}/cancel`);
    return response.data;
  }
};
