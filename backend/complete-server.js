const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
  origin: ["http://localhost:8081", "http://localhost:8082", "http://localhost:8083", "http://localhost:8084", "http://localhost:5173"],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(express.json());

// Mock database for transactions
let transactions = [
  {
    id: "TXN_001",
    userId: "USR_7834",
    username: "crypto_trader_99",
    amount: 25000,
    paymentMethod: "CRYPTO",
    description: "Bitcoin purchase",
    date: "2024-01-15",
    time: "14:30:22",
    status: "COMPLETED",
    riskScore: 0.3,
    riskLevel: "LOW"
  },
  {
    id: "TXN_002",
    userId: "USR_5621",
    username: "john_doe_trader",
    amount: 8500,
    paymentMethod: "CARD",
    description: "Ethereum transaction",
    date: "2024-01-15",
    time: "14:25:15",
    status: "PENDING",
    riskScore: 0.6,
    riskLevel: "MEDIUM"
  },
  {
    id: "TXN_003",
    userId: "USR_9123",
    username: "alice_crypto",
    amount: 45000,
    paymentMethod: "CRYPTO",
    description: "Large crypto transfer",
    date: "2024-01-15",
    time: "14:20:08",
    status: "FLAGGED",
    riskScore: 0.9,
    riskLevel: "HIGH"
  }
];

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Zenith Cipher Sense API',
    version: '1.0.0'
  });
});

// GET /api/transactions - Get all transactions with filtering, sorting, and pagination
app.get('/api/transactions', (req, res) => {
  try {
    const {
      search,
      paymentMethod,
      status,
      minAmount,
      maxAmount,
      startDate,
      endDate,
      riskLevel,
      sortField = 'date',
      sortDirection = 'desc',
      page = '1',
      limit = '10'
    } = req.query;

    let filteredTransactions = [...transactions];

    // Apply filters
    if (search) {
      const searchLower = search.toLowerCase();
      filteredTransactions = filteredTransactions.filter(t => 
        t.username.toLowerCase().includes(searchLower) ||
        t.id.toLowerCase().includes(searchLower) ||
        t.description.toLowerCase().includes(searchLower)
      );
    }

    if (paymentMethod && paymentMethod !== 'ALL') {
      filteredTransactions = filteredTransactions.filter(t => t.paymentMethod === paymentMethod);
    }

    if (status) {
      filteredTransactions = filteredTransactions.filter(t => t.status === status);
    }

    if (minAmount) {
      filteredTransactions = filteredTransactions.filter(t => t.amount >= Number(minAmount));
    }

    if (maxAmount) {
      filteredTransactions = filteredTransactions.filter(t => t.amount <= Number(maxAmount));
    }

    if (riskLevel) {
      filteredTransactions = filteredTransactions.filter(t => t.riskLevel === riskLevel);
    }

    // Apply sorting
    filteredTransactions.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });

    // Apply pagination
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const total = filteredTransactions.length;
    const totalPages = Math.ceil(total / limitNum);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);

    const response = {
      transactions: paginatedTransactions,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch transactions'
    });
  }
});

// GET /api/transactions/:id - Get a specific transaction
app.get('/api/transactions/:id', (req, res) => {
  try {
    const { id } = req.params;
    const transaction = transactions.find(t => t.id === id);

    if (!transaction) {
      return res.status(404).json({ 
        error: 'Transaction not found',
        message: `Transaction with ID ${id} does not exist`
      });
    }

    res.json(transaction);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch transaction'
    });
  }
});

// POST /api/transactions - Create a new transaction
app.post('/api/transactions', (req, res) => {
  try {
    const transactionData = req.body;

    // Validate required fields
    const requiredFields = ['userId', 'username', 'amount', 'paymentMethod', 'description'];
    for (const field of requiredFields) {
      if (!transactionData[field]) {
        return res.status(400).json({
          error: 'Validation error',
          message: `Field '${field}' is required`
        });
      }
    }

    // Generate current date and time
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().split(' ')[0];

    // Calculate risk score based on amount and payment method
    let riskScore = Math.random() * 0.3; // Base risk
    if (transactionData.amount > 50000) riskScore += 0.4;
    if (transactionData.amount > 100000) riskScore += 0.3;
    if (transactionData.paymentMethod === 'CRYPTO') riskScore += 0.2;
    riskScore = Math.min(1, riskScore);

    // Determine risk level
    let riskLevel = 'LOW';
    if (riskScore >= 0.7) riskLevel = 'HIGH';
    else if (riskScore >= 0.4) riskLevel = 'MEDIUM';

    // Determine status based on risk score
    let status = 'COMPLETED';
    if (riskScore > 0.7) status = 'FLAGGED';
    else if (riskScore > 0.4) status = 'PENDING';

    const newTransaction = {
      id: `TXN_${uuidv4().substring(0, 8).toUpperCase()}`,
      ...transactionData,
      date,
      time,
      status,
      riskScore,
      riskLevel
    };

    transactions.push(newTransaction);
    res.status(201).json(newTransaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to create transaction'
    });
  }
});

// POST /api/transactions/:id/actions - Perform actions on transactions
app.post('/api/transactions/:id/actions', (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body;

    const transactionIndex = transactions.findIndex(t => t.id === id);
    if (transactionIndex === -1) {
      return res.status(404).json({ 
        error: 'Transaction not found',
        message: `Transaction with ID ${id} does not exist`
      });
    }

    const transaction = transactions[transactionIndex];
    let updates = {};

    switch (action) {
      case 'approve':
        updates.status = 'COMPLETED';
        updates.riskScore = Math.max(0.1, transaction.riskScore - 0.3);
        break;
      case 'reject':
        updates.status = 'FAILED';
        updates.riskScore = Math.min(1, transaction.riskScore + 0.2);
        break;
      case 'flag':
        updates.status = 'FLAGGED';
        updates.riskScore = Math.max(0.7, transaction.riskScore);
        break;
      case 'unflag':
        updates.status = 'PENDING';
        updates.riskScore = Math.max(0.3, transaction.riskScore - 0.2);
        break;
      default:
        return res.status(400).json({
          error: 'Invalid action',
          message: `Action '${action}' is not supported. Valid actions: approve, reject, flag, unflag`
        });
    }

    // Update risk level based on new risk score
    if (updates.riskScore >= 0.7) updates.riskLevel = 'HIGH';
    else if (updates.riskScore >= 0.4) updates.riskLevel = 'MEDIUM';
    else updates.riskLevel = 'LOW';

    const updatedTransaction = { ...transaction, ...updates };
    transactions[transactionIndex] = updatedTransaction;

    res.json(updatedTransaction);
  } catch (error) {
    console.error('Error performing transaction action:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to perform transaction action'
    });
  }
});

// GET /api/transactions/stats/summary - Get transaction statistics
app.get('/api/transactions/stats/summary', (req, res) => {
  try {
    const stats = {
      total: transactions.length,
      completed: transactions.filter(t => t.status === 'COMPLETED').length,
      pending: transactions.filter(t => t.status === 'PENDING').length,
      failed: transactions.filter(t => t.status === 'FAILED').length,
      flagged: transactions.filter(t => t.status === 'FLAGGED').length,
      totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0),
      averageAmount: transactions.length > 0 ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length : 0,
      highRisk: transactions.filter(t => t.riskScore >= 0.7).length,
      mediumRisk: transactions.filter(t => t.riskScore >= 0.4 && t.riskScore < 0.7).length,
      lowRisk: transactions.filter(t => t.riskScore < 0.4).length,
      paymentMethods: {
        CARD: transactions.filter(t => t.paymentMethod === 'CARD').length,
        NET_BANKING: transactions.filter(t => t.paymentMethod === 'NET_BANKING').length,
        CRYPTO: transactions.filter(t => t.paymentMethod === 'CRYPTO').length,
        WALLET: transactions.filter(t => t.paymentMethod === 'WALLET').length
      }
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching transaction stats:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch transaction statistics'
    });
  }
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
      health: '/api/health',
      transactions: '/api/transactions',
      cipherAnalyze: '/api/cipher/analyze'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Zenith Cipher Sense API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔗 API base URL: http://localhost:${PORT}/api`);
  console.log(`📝 Press Ctrl+C to stop the server`);
});

module.exports = app;
