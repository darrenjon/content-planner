import ky from 'ky';

// Add auth headers / error hooks here when the project needs them.
const apiClient = ky.create({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
});

export default apiClient;
