import axiosClient from './axiosClient';

export const scheduleApi = {
  createSchedule: async (data) => {
    const response = await axiosClient.post('/schedules', data);
    return response.data;
  },
  
  getMySchedules: async () => {
    const response = await axiosClient.get('/schedules/me');
    return response.data;
  },
  
  updateSchedule: async (id, data) => {
    const response = await axiosClient.put(`/schedules/${id}`, data);
    return response.data;
  },
  
  toggleSchedule: async (id) => {
    const response = await axiosClient.patch(`/schedules/${id}/toggle`);
    return response.data;
  },
  
  deleteSchedule: async (id) => {
    const response = await axiosClient.delete(`/schedules/${id}`);
    return response.data;
  }
};
