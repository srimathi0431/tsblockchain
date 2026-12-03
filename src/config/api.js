// API Configuration
// Automatically uses correct URL based on environment

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8050/api';

export default API_URL;

// Usage in components:
// import API_URL from './config/api';
// fetch(`${API_URL}/admin/login`, ...)
