const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
  origin: ["http://localhost:8081", "http://localhost:8082", "http://localhost:8083", "http://localhost:8084"],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Zenith Cipher Sense API',
    version: '1.0.0'
  });
});

// Cipher analysis endpoint
app.post('/api/cipher/analyze', (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Query field is required and must be a string'
      });
    }

    const queryLower = query.toLowerCase().trim();

    // Check for mixer/privacy/anonymizing services
    if (anyKeywordInQuery(queryLower, ["mixer", "privacy", "anon", "tornado", "coinjoin", "wasabi", "samourai"])) {
      return res.json({
        level: "High Risk",
        explanation: "Address linked to mixers or anonymizing services."
      });
    }

    // Check for unusual transaction patterns
    if (queryLower.startsWith("0xdead")) {
      return res.json({
        level: "Suspicious",
        explanation: "Unusual transaction pattern detected."
      });
    }

    // Check for burn/destroy patterns
    if (anyKeywordInQuery(queryLower, ["burn", "destroy", "null"])) {
      return res.json({
        level: "Suspicious",
        explanation: "Transaction involves burning or destroying tokens."
      });
    }

    // Check for unusual zero patterns
    if (queryLower.startsWith("0x000000") || queryLower.endsWith("000000")) {
      return res.json({
        level: "Suspicious",
        explanation: "Address contains unusual zero patterns."
      });
    }

    // Check for known suspicious patterns
    const suspiciousPatterns = ["0x1234", "0xabcd", "0xfeed", "0xbeef"];
    if (anyKeywordInQuery(queryLower, suspiciousPatterns)) {
      return res.json({
        level: "Suspicious",
        explanation: "Address contains suspicious hexadecimal patterns."
      });
    }

    // Default case - no suspicious activity detected
    return res.json({
      level: "Normal",
      explanation: "No suspicious cipher usage detected."
    });

  } catch (error) {
    console.error('Error analyzing cipher:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to analyze cipher'
    });
  }
});

// Helper function to check if any keyword is in the query
function anyKeywordInQuery(query, keywords) {
  return keywords.some(keyword => query.includes(keyword));
}

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Zenith Cipher Sense API',
    version: '1.0.0',
    description: 'Crypto Crime Detection Dashboard Backend API',
    endpoints: {
      health: '/health',
      cipherAnalyze: '/api/cipher/analyze'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Zenith Cipher Sense API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 API base URL: http://localhost:${PORT}/api`);
  console.log(`📝 Press Ctrl+C to stop the server`);
});

module.exports = app;

