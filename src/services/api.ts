import { Transaction, TransactionResponse, CreateTransactionRequest, UpdateTransactionRequest } from '../types/transaction';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Transaction methods
  async getTransactions(params: {
    search?: string;
    paymentMethod?: string;
    status?: string;
    minAmount?: number;
    maxAmount?: number;
    startDate?: string;
    endDate?: string;
    riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
    sortField?: string;
    sortDirection?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  } = {}): Promise<TransactionResponse> {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, value.toString());
      }
    });

    const queryString = searchParams.toString();
    const endpoint = `/transactions${queryString ? `?${queryString}` : ''}`;
    
    return this.request<TransactionResponse>(endpoint);
  }

  async getTransaction(id: string): Promise<Transaction> {
    return this.request<Transaction>(`/transactions/${id}`);
  }

  async createTransaction(transactionData: CreateTransactionRequest): Promise<Transaction> {
    return this.request<Transaction>('/transactions', {
      method: 'POST',
      body: JSON.stringify(transactionData),
    });
  }

  async updateTransaction(id: string, updates: UpdateTransactionRequest): Promise<Transaction> {
    return this.request<Transaction>(`/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteTransaction(id: string): Promise<void> {
    return this.request<void>(`/transactions/${id}`, {
      method: 'DELETE',
    });
  }

  async performTransactionAction(id: string, action: 'approve' | 'reject' | 'flag' | 'unflag'): Promise<Transaction> {
    return this.request<Transaction>(`/transactions/${id}/actions`, {
      method: 'POST',
      body: JSON.stringify({ action }),
    });
  }

  async getTransactionStats(): Promise<{
    total: number;
    completed: number;
    pending: number;
    failed: number;
    flagged: number;
    totalAmount: number;
    averageAmount: number;
    highRisk: number;
    mediumRisk: number;
    lowRisk: number;
    paymentMethods: {
      CARD: number;
      NET_BANKING: number;
      CRYPTO: number;
      WALLET: number;
    };
  }> {
    return this.request('/transactions/stats/summary');
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string; service: string; version: string }> {
    return this.request('/health');
  }
}

export const apiService = new ApiService();
export default apiService;

