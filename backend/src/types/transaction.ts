export interface Transaction {
  id: string;
  date: string;
  time: string;
  userId: string;
  username: string;
  amount: number;
  paymentMethod: 'CARD' | 'NET_BANKING' | 'CRYPTO' | 'WALLET';
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'FLAGGED';
  description: string;
  riskScore: number;
  createdAt: string;
  updatedAt: string;
  ipAddress?: string;
  location?: string;
  deviceInfo?: string;
  bankDetails?: {
    bankName?: string;
    accountNumber?: string;
    routingNumber?: string;
  };
  cryptoDetails?: {
    walletAddress?: string;
    transactionHash?: string;
    coinType?: string;
  };
  cardDetails?: {
    cardNumber?: string;
    cardType?: string;
    expiryDate?: string;
  };
}

export interface TransactionFilters {
  search?: string;
  paymentMethod?: string;
  status?: string;
  minAmount?: number;
  maxAmount?: number;
  startDate?: string;
  endDate?: string;
  riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface TransactionSort {
  field: keyof Transaction;
  direction: 'asc' | 'desc';
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface TransactionResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateTransactionRequest {
  userId: string;
  username: string;
  amount: number;
  paymentMethod: Transaction['paymentMethod'];
  description: string;
  ipAddress?: string;
  location?: string;
  deviceInfo?: string;
  bankDetails?: Transaction['bankDetails'];
  cryptoDetails?: Transaction['cryptoDetails'];
  cardDetails?: Transaction['cardDetails'];
}

export interface UpdateTransactionRequest {
  status?: Transaction['status'];
  riskScore?: number;
  description?: string;
}

