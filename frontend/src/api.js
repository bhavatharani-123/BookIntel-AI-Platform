import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

export const getBooks = () => api.get('/books/');
export const getBook = (id) => api.get(`/books/${id}/`);
export const getRecommendations = (id) => api.get(`/books/${id}/recommend/`);
export const scrapeBooks = () => api.post('/scrape/');
export const askQuestion = (question) => api.post('/ask/', { question });
export const getChatHistory = () => api.get('/chat-history/');

export default api;
