import dotenv from 'dotenv';

dotenv.config();

export const config = {
  PORT: parseInt(process.env.PORT || '3005', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // OpenAI
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  OPENAI_MODEL: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
  
  // Google Translate (for Bangla support)
  GOOGLE_TRANSLATE_API_KEY: process.env.GOOGLE_TRANSLATE_API_KEY || '',
  
  // Redis for caching
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  
  // File upload
  UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
  MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB
  
  // CORS
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  
  // Rate limiting
  RATE_LIMIT_WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
  RATE_LIMIT_MAX: parseInt(process.env.RATE_LIMIT_MAX || '50', 10),
  
  // Medical safety
  EMERGENCY_KEYWORDS: [
    'chest pain', 'difficulty breathing', 'severe headache', 'unconscious',
    'stroke', 'heart attack', 'bleeding heavily', 'severe burn',
    'poisoning', 'suicide', 'overdose', 'anaphylaxis'
  ],
};
