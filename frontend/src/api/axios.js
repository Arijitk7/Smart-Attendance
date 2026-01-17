import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Proxied by Vite to http://localhost:5000
    // If you deploy to Vercel/Render, this will need to point to your production details
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            const { token } = JSON.parse(userInfo);
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
