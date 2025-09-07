// API Configuration for MediAid Frontend
const API_CONFIG = {
  BASE_URL: process.env.NODE_ENV === 'production' ? 'https://api.mediaid.com' : 'http://localhost',
  AUTH_SERVICE: process.env.NODE_ENV === 'production' ? 'https://auth.mediaid.com' : 'http://localhost:3001',
  AI_SERVICE: process.env.NODE_ENV === 'production' ? 'https://ai.mediaid.com' : 'http://localhost:3002',
  TIMEOUT: 10000, // 10 seconds
};

export default API_CONFIG;
