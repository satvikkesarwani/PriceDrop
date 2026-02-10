import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const trackProduct = async (data) => {
    const response = await api.post('/track', data);
    return response.data;
};

export const previewProduct = async (url) => {
    const response = await api.post('/preview', { url });
    return response.data;
};

export const getStatus = async (email) => {
    const response = await api.get(`/status?email=${email}`);
    return response.data;
};

export const checkNow = async (productId) => {
    const response = await api.post('/check-now', { productId });
    return response.data;
};

export const stopTracking = async (productId) => {
    const response = await api.delete('/stop', { data: { productId } });
    return response.data;
};

export const loginUser = async (name, email) => {
    const response = await api.post('/user/login', { name, email });
    return response.data;
};

export default api;
