import 'dotenv/config';

export default {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  apiBaseUrl: process.env.API_BASE_URL || 'http://etarget.dsisamson.com',
  apiKey: process.env.API_KEY, 
  cacheSeconds: Number(process.env.CACHE_SECONDS) || 300, // how long an API answer is reused
};