import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config';
import triageRoutes from './routes/triage.routes';
import ocrRoutes from './routes/ocr.routes';
import translationRoutes from './routes/translation.routes';
import scribeRoutes from './routes/scribe.routes';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: config.ALLOWED_ORIGINS,
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/triage', triageRoutes);
app.use('/api/ocr', ocrRoutes);
app.use('/api/translation', translationRoutes);
app.use('/api/scribe', scribeRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'ai-service',
    version: process.env.npm_package_version || '1.0.0',
    timestamp: new Date().toISOString(),
    features: {
      triage: true,
      ocr: true,
      translation: true,
      scribe: true,
    },
  });
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  try {
    const PORT = config.PORT || 3005;
    app.listen(PORT, () => {
      console.log(`🤖 AI service running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Failed to start AI service:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received, shutting down gracefully');
  process.exit(0);
});

startServer();
