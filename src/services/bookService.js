import apiClient from './apiClient';

const bookService = {
    // Get all books
    getBooks: async () => {
        try {
            const response = await apiClient.get('/books/');
            return response.data;
        } catch (error) {
            console.error('Error fetching books:', error);
            throw error;
        }
    },

    // Get a single book by ID
    getBookById: async (id) => {
        try {
            const response = await apiClient.get(`/books/${id}/`);
            return response.data;
        } catch (error) {
            console.error(`Error fetching book ${id}:`, error);
            throw error;
        }
    },

    // Search books
    searchBooks: async (query) => {
        try {
            const response = await apiClient.get(`/books/search/?q=${encodeURIComponent(query)}`);
            return response.data;
        } catch (error) {
            console.error('Error searching books:', error);
            throw error;
        }
    },
};

export default bookService;
