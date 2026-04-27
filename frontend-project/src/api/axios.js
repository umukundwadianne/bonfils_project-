import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5001/api',
});

// Add token to requests
API.interceptors.request.use((req) => {
    try {
        const userData = localStorage.getItem('user');
        if (userData) {
            const user = JSON.parse(userData);
            if (user && user.token) {
                req.headers.Authorization = `Bearer ${user.token}`;
            }
        }
    } catch (error) {
        console.error('Auth interceptor error:', error);
    }
    return req;
});

export default API;
