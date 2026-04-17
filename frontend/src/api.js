import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Backend base URL
});

// Add a request interceptor to attach the JWT token
api.interceptors.request.use(
  (config) => {
    const loggedInUserStr = localStorage.getItem('currentUser');
    if (loggedInUserStr) {
        try {
            const user = JSON.parse(loggedInUserStr);
            if (user.token) {
                config.headers.Authorization = `Bearer ${user.token}`;
            }
        } catch (e) {
            console.error('Error reading auth token:', e);
        }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
