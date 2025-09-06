import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import transactionRoutes from './routes/transactions.js';
import cipherRoutes from './routes/cipher.js';
import config from './config/environment.js';

const app = express();
const PORT = config.port;

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Logging middleware
app.use(morgan('combined'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Zenith Cipher Sense API',
    version: '1.0.0'
  });
});

// API routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/cipher', cipherRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Zenith Cipher Sense API',
    version: '1.0.0',
    description: 'Crypto Crime Detection Dashboard Backend API',
    endpoints: {
      health: '/health',
      transactions: '/api/transactions',
      transactionStats: '/api/transactions/stats/summary'
    },
    documentation: 'https://github.com/your-repo/zenith-cipher-sense'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: [
      'GET /',
      'GET /health',
      'GET /api/transactions',
      'GET /api/transactions/:id',
      'POST /api/transactions',
      'PUT /api/transactions/:id',
      'DELETE /api/transactions/:id',
      'POST /api/transactions/:id/actions',
      'GET /api/transactions/stats/summary'
    ]
  });
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Global error handler:', err);
  
  res.status(err.status || 500).json({
    error: err.name || 'Internal Server Error',
    message: err.message || 'An unexpected error occurred',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Zenith Cipher Sense API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 API base URL: http://localhost:${PORT}/api`);
  console.log(`🌐 Frontend URL: ${config.frontendUrl}`);
  console.log(`📝 Environment: ${config.nodeEnv}`);
});

export default app;
