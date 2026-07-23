import axiosClient from './axiosClient';

export const authApi = {
  login: async (email, password, role) => {
    const response = await axiosClient.post('/auth/login', { email, password, role });
    return response.data;
  },
  
  register: async (data) => {
    const response = await axiosClient.post('/auth/register', data);
    return response.data;
  },
  
  getMe: async () => {
    const response = await axiosClient.get('/auth/me');
    return response.data;
  },
  
  updateProfile: async (data) => {
    const response = await axiosClient.put('/auth/profile', data);
    return response.data;
  }
};
