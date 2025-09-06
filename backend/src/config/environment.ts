export const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:8081',
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3001/api'
};

export default config;

