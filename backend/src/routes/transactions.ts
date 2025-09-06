import { Router, Request, Response } from 'express';
import { mockDatabase } from '../data/mockDatabase.js';
import { 
  Transaction, 
  TransactionFilters, 
  TransactionSort, 
  PaginationParams,
  TransactionResponse,
  CreateTransactionRequest,
  UpdateTransactionRequest
} from '../types/transaction.js';

const router = Router();

// GET /api/transactions - Get all transactions with filtering, sorting, and pagination
router.get('/', (req: Request, res: Response) => {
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

    // Build filters
    const filters: TransactionFilters = {
      search: search as string,
      paymentMethod: paymentMethod as string,
      status: status as string,
      minAmount: minAmount ? Number(minAmount) : undefined,
      maxAmount: maxAmount ? Number(maxAmount) : undefined,
      startDate: startDate as string,
      endDate: endDate as string,
      riskLevel: riskLevel as 'LOW' | 'MEDIUM' | 'HIGH'
    };

    // Get filtered transactions
    let transactions = mockDatabase.searchTransactions(filters);

    // Apply sorting
    const sort: TransactionSort = {
      field: sortField as keyof Transaction,
      direction: sortDirection as 'asc' | 'desc'
    };

    transactions.sort((a, b) => {
      const aVal = a[sort.field];
      const bVal = b[sort.field];

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sort.direction === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sort.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });

    // Apply pagination
    const pagination: PaginationParams = {
      page: Number(page),
      limit: Number(limit)
    };

    const total = transactions.length;
    const totalPages = Math.ceil(total / pagination.limit);
    const startIndex = (pagination.page - 1) * pagination.limit;
    const endIndex = startIndex + pagination.limit;
    const paginatedTransactions = transactions.slice(startIndex, endIndex);

    const response: TransactionResponse = {
      transactions: paginatedTransactions,
      total,
      page: pagination.page,
      limit: pagination.limit,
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
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const transaction = mockDatabase.getTransactionById(id);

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
router.post('/', (req: Request, res: Response) => {
  try {
    const transactionData: CreateTransactionRequest = req.body;

    // Validate required fields
    const requiredFields = ['userId', 'username', 'amount', 'paymentMethod', 'description'];
    for (const field of requiredFields) {
      if (!transactionData[field as keyof CreateTransactionRequest]) {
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

    // Determine status based on risk score
    let status: Transaction['status'] = 'COMPLETED';
    if (riskScore > 0.7) status = 'FLAGGED';
    else if (riskScore > 0.4) status = 'PENDING';

    const newTransactionData = {
      ...transactionData,
      date,
      time,
      status,
      riskScore
    };

    const newTransaction = mockDatabase.createTransaction(newTransactionData);
    res.status(201).json(newTransaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to create transaction'
    });
  }
});

// PUT /api/transactions/:id - Update a transaction
router.put('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates: UpdateTransactionRequest = req.body;

    const updatedTransaction = mockDatabase.updateTransaction(id, updates);

    if (!updatedTransaction) {
      return res.status(404).json({ 
        error: 'Transaction not found',
        message: `Transaction with ID ${id} does not exist`
      });
    }

    res.json(updatedTransaction);
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to update transaction'
    });
  }
});

// DELETE /api/transactions/:id - Delete a transaction
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = mockDatabase.deleteTransaction(id);

    if (!deleted) {
      return res.status(404).json({ 
        error: 'Transaction not found',
        message: `Transaction with ID ${id} does not exist`
      });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to delete transaction'
    });
  }
});

// POST /api/transactions/:id/actions - Perform actions on transactions (approve, reject, etc.)
router.post('/:id/actions', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { action } = req.body;

    const transaction = mockDatabase.getTransactionById(id);
    if (!transaction) {
      return res.status(404).json({ 
        error: 'Transaction not found',
        message: `Transaction with ID ${id} does not exist`
      });
    }

    let updates: Partial<Transaction> = {};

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

    const updatedTransaction = mockDatabase.updateTransaction(id, updates);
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
router.get('/stats/summary', (req: Request, res: Response) => {
  try {
    const transactions = mockDatabase.getAllTransactions();
    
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

export default router;

