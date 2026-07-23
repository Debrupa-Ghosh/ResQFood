import axiosClient from './axiosClient';

export const matchingApi = {
  getRecommendations: async (donationId) => {
    const response = await axiosClient.get(`/matching/recommendations/${donationId}`);
    return response.data;
  }
};
