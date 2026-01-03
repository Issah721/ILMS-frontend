import apiClient from './apiClient';

const recommendationService = {
    // Get AI-powered recommendations for the current user
    getAIRecommendations: async () => {
        try {
            const response = await apiClient.get('/recommendations/me/');
            return response.data;
        } catch (error) {
            console.error('Error fetching recommendations:', error);
            throw error;
        }
    },
};

export default recommendationService;
