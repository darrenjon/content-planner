import ky from 'ky';

// Vite proxies /api to the backend (see vite.config.ts).
const apiClient = ky.create({
  baseUrl: '/api/',
});

export default apiClient;
