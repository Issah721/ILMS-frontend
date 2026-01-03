import apiClient from './apiClient';

const statsService = {
    // Get dashboard statistics
    getStats: async () => {
        try {
            const response = await apiClient.get('/stats/');
            return response.data;
        } catch (error) {
            console.error('Error fetching stats:', error);
            throw error;
        }
    },
};

export default statsService;
