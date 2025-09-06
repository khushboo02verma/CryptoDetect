import { v4 as uuidv4 } from 'uuid';
import { Transaction } from '../types/transaction.js';

// Mock database - in production, this would be a real database
class MockDatabase {
  private transactions: Transaction[] = [];
  private nextId = 1;

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    const mockTransactions: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>[] = [
      {
        date: "2024-01-15",
        time: "14:30:22",
        userId: "USR_7834",
        username: "crypto_trader_99",
        amount: 25000,
        paymentMethod: 'CRYPTO',
        status: 'FLAGGED',
        description: "Bitcoin transfer to external wallet",
        riskScore: 0.95,
        ipAddress: "192.168.1.100",
        location: "New York, NY",
        deviceInfo: "Chrome 120.0.0.0 on Windows 10",
        cryptoDetails: {
          walletAddress: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
          transactionHash: "0x1234567890abcdef1234567890abcdef12345678",
          coinType: "BTC"
        }
      },
      {
        date: "2024-01-15",
        time: "14:25:15",
        userId: "USR_5621",
        username: "john_doe_trader",
        amount: 8500,
        paymentMethod: 'CARD',
        status: 'COMPLETED',
        description: "Cryptocurrency purchase",
        riskScore: 0.25,
        ipAddress: "10.0.0.50",
        location: "Los Angeles, CA",
        deviceInfo: "Safari 17.1 on macOS 14.1",
        cardDetails: {
          cardNumber: "**** **** **** 1234",
          cardType: "Visa",
          expiryDate: "12/26"
        }
      },
      {
        date: "2024-01-15",
        time: "14:20:08",
        userId: "USR_9123",
        username: "alice_crypto",
        amount: 45000,
        paymentMethod: 'NET_BANKING',
        status: 'PENDING',
        description: "Large deposit for trading",
        riskScore: 0.78,
        ipAddress: "172.16.0.25",
        location: "Chicago, IL",
        deviceInfo: "Firefox 121.0 on Ubuntu 22.04",
        bankDetails: {
          bankName: "Chase Bank",
          accountNumber: "****1234",
          routingNumber: "021000021"
        }
      },
      {
        date: "2024-01-15",
        time: "14:15:42",
        userId: "USR_2445",
        username: "forex_king",
        amount: 3200,
        paymentMethod: 'WALLET',
        status: 'COMPLETED',
        description: "Withdrawal to digital wallet",
        riskScore: 0.15,
        ipAddress: "203.0.113.10",
        location: "Miami, FL",
        deviceInfo: "Edge 120.0.0.0 on Windows 11"
      },
      {
        date: "2024-01-15",
        time: "14:10:33",
        userId: "USR_8876",
        username: "day_trader_pro",
        amount: 12750,
        paymentMethod: 'CRYPTO',
        status: 'FAILED',
        description: "Failed cryptocurrency transfer",
        riskScore: 0.60,
        ipAddress: "198.51.100.5",
        location: "Seattle, WA",
        deviceInfo: "Chrome 120.0.0.0 on Android 14",
        cryptoDetails: {
          walletAddress: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
          transactionHash: "0xfailed1234567890abcdef1234567890abcdef",
          coinType: "ETH"
        }
      },
      {
        date: "2024-01-15",
        time: "13:45:18",
        userId: "USR_1234",
        username: "investor_jane",
        amount: 5500,
        paymentMethod: 'CARD',
        status: 'COMPLETED',
        description: "Ethereum purchase",
        riskScore: 0.10,
        ipAddress: "192.0.2.15",
        location: "Boston, MA",
        deviceInfo: "Safari 17.1 on iOS 17.1",
        cardDetails: {
          cardNumber: "**** **** **** 5678",
          cardType: "Mastercard",
          expiryDate: "08/25"
        }
      },
      {
        date: "2024-01-15",
        time: "13:30:55",
        userId: "USR_9876",
        username: "whale_trader",
        amount: 75000,
        paymentMethod: 'NET_BANKING',
        status: 'FLAGGED',
        description: "Large institutional transfer",
        riskScore: 0.88,
        ipAddress: "203.0.113.20",
        location: "San Francisco, CA",
        deviceInfo: "Chrome 120.0.0.0 on macOS 14.1",
        bankDetails: {
          bankName: "Bank of America",
          accountNumber: "****9876",
          routingNumber: "026009593"
        }
      },
      {
        date: "2024-01-15",
        time: "13:15:22",
        userId: "USR_5555",
        username: "crypto_newbie",
        amount: 250,
        paymentMethod: 'CARD',
        status: 'COMPLETED',
        description: "First-time crypto purchase",
        riskScore: 0.05,
        ipAddress: "198.51.100.10",
        location: "Austin, TX",
        deviceInfo: "Chrome 120.0.0.0 on Windows 10",
        cardDetails: {
          cardNumber: "**** **** **** 9012",
          cardType: "Visa",
          expiryDate: "06/27"
        }
      }
    ];

    // Add more realistic data
    for (let i = 0; i < 50; i++) {
      const randomTransaction = this.generateRandomTransaction();
      mockTransactions.push(randomTransaction);
    }

    // Convert to full Transaction objects with IDs and timestamps
    this.transactions = mockTransactions.map(txn => ({
      ...txn,
      id: `TXN_${String(this.nextId++).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
  }

  private generateRandomTransaction(): Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'> {
    const paymentMethods: Transaction['paymentMethod'][] = ['CARD', 'NET_BANKING', 'CRYPTO', 'WALLET'];
    const statuses: Transaction['status'][] = ['COMPLETED', 'PENDING', 'FAILED', 'FLAGGED'];
    const usernames = [
      'crypto_enthusiast', 'bitcoin_hodler', 'ethereum_trader', 'defi_user', 'nft_collector',
      'blockchain_dev', 'mining_pool', 'exchange_user', 'wallet_owner', 'smart_contract_user',
      'yield_farmer', 'liquidity_provider', 'arbitrage_bot', 'trading_algo', 'portfolio_manager'
    ];
    const descriptions = [
      'Cryptocurrency purchase', 'Bitcoin transfer', 'Ethereum transaction', 'DeFi protocol interaction',
      'NFT marketplace purchase', 'Yield farming deposit', 'Liquidity pool addition', 'Arbitrage trade',
      'Portfolio rebalancing', 'Smart contract execution', 'Cross-chain bridge', 'Staking reward claim'
    ];

    const today = new Date();
    const randomDays = Math.floor(Math.random() * 30);
    const randomDate = new Date(today.getTime() - randomDays * 24 * 60 * 60 * 1000);
    
    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const username = usernames[Math.floor(Math.random() * usernames.length)];
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    // Generate risk score based on amount and payment method
    const amount = Math.floor(Math.random() * 100000) + 100;
    let riskScore = Math.random() * 0.3; // Base risk
    
    if (amount > 50000) riskScore += 0.4;
    if (amount > 100000) riskScore += 0.3;
    if (paymentMethod === 'CRYPTO') riskScore += 0.2;
    if (status === 'FLAGGED') riskScore = Math.max(0.7, riskScore);
    
    riskScore = Math.min(1, riskScore);

    const transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'> = {
      date: randomDate.toISOString().split('T')[0],
      time: randomDate.toTimeString().split(' ')[0],
      userId: `USR_${Math.floor(Math.random() * 10000)}`,
      username,
      amount,
      paymentMethod,
      status,
      description,
      riskScore,
      ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      location: this.getRandomLocation(),
      deviceInfo: this.getRandomDeviceInfo()
    };

    // Add method-specific details
    if (paymentMethod === 'CRYPTO') {
      transaction.cryptoDetails = {
        walletAddress: this.generateWalletAddress(),
        transactionHash: this.generateTransactionHash(),
        coinType: ['BTC', 'ETH', 'USDT', 'BNB'][Math.floor(Math.random() * 4)]
      };
    } else if (paymentMethod === 'CARD') {
      transaction.cardDetails = {
        cardNumber: `**** **** **** ${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        cardType: ['Visa', 'Mastercard', 'American Express'][Math.floor(Math.random() * 3)],
        expiryDate: `${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}/${String(Math.floor(Math.random() * 5) + 25)}`
      };
    } else if (paymentMethod === 'NET_BANKING') {
      transaction.bankDetails = {
        bankName: ['Chase Bank', 'Bank of America', 'Wells Fargo', 'Citibank'][Math.floor(Math.random() * 4)],
        accountNumber: `****${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        routingNumber: Math.floor(Math.random() * 1000000000).toString().padStart(9, '0')
      };
    }

    return transaction;
  }

  private getRandomLocation(): string {
    const locations = [
      'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ',
      'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA', 'Dallas, TX', 'San Jose, CA',
      'Austin, TX', 'Jacksonville, FL', 'Fort Worth, TX', 'Columbus, OH', 'Charlotte, NC',
      'San Francisco, CA', 'Indianapolis, IN', 'Seattle, WA', 'Denver, CO', 'Washington, DC'
    ];
    return locations[Math.floor(Math.random() * locations.length)];
  }

  private getRandomDeviceInfo(): string {
    const browsers = ['Chrome', 'Firefox', 'Safari', 'Edge'];
    const os = ['Windows 10', 'Windows 11', 'macOS 14.1', 'Ubuntu 22.04', 'iOS 17.1', 'Android 14'];
    const browser = browsers[Math.floor(Math.random() * browsers.length)];
    const operatingSystem = os[Math.floor(Math.random() * os.length)];
    const version = Math.floor(Math.random() * 20) + 100;
    return `${browser} ${version}.0.0.0 on ${operatingSystem}`;
  }

  private generateWalletAddress(): string {
    const chars = '0123456789abcdef';
    let result = '0x';
    for (let i = 0; i < 40; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  }

  private generateTransactionHash(): string {
    const chars = '0123456789abcdef';
    let result = '0x';
    for (let i = 0; i < 64; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  }

  // Database operations
  getAllTransactions(): Transaction[] {
    return [...this.transactions];
  }

  getTransactionById(id: string): Transaction | undefined {
    return this.transactions.find(txn => txn.id === id);
  }

  createTransaction(transactionData: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Transaction {
    const newTransaction: Transaction = {
      ...transactionData,
      id: `TXN_${String(this.nextId++).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.transactions.unshift(newTransaction); // Add to beginning for newest first
    return newTransaction;
  }

  updateTransaction(id: string, updates: Partial<Transaction>): Transaction | null {
    const index = this.transactions.findIndex(txn => txn.id === id);
    if (index === -1) return null;

    this.transactions[index] = {
      ...this.transactions[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return this.transactions[index];
  }

  deleteTransaction(id: string): boolean {
    const index = this.transactions.findIndex(txn => txn.id === id);
    if (index === -1) return false;

    this.transactions.splice(index, 1);
    return true;
  }

  searchTransactions(filters: any): Transaction[] {
    let results = [...this.transactions];

    // Apply filters
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      results = results.filter(txn => 
        txn.username.toLowerCase().includes(searchTerm) ||
        txn.id.toLowerCase().includes(searchTerm) ||
        txn.description.toLowerCase().includes(searchTerm) ||
        txn.userId.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.paymentMethod && filters.paymentMethod !== 'ALL') {
      results = results.filter(txn => txn.paymentMethod === filters.paymentMethod);
    }

    if (filters.status) {
      results = results.filter(txn => txn.status === filters.status);
    }

    if (filters.minAmount) {
      results = results.filter(txn => txn.amount >= filters.minAmount);
    }

    if (filters.maxAmount) {
      results = results.filter(txn => txn.amount <= filters.maxAmount);
    }

    if (filters.startDate) {
      results = results.filter(txn => txn.date >= filters.startDate);
    }

    if (filters.endDate) {
      results = results.filter(txn => txn.date <= filters.endDate);
    }

    if (filters.riskLevel) {
      results = results.filter(txn => {
        const riskScore = txn.riskScore;
        switch (filters.riskLevel) {
          case 'LOW': return riskScore < 0.4;
          case 'MEDIUM': return riskScore >= 0.4 && riskScore < 0.7;
          case 'HIGH': return riskScore >= 0.7;
          default: return true;
        }
      });
    }

    return results;
  }
}

// Export singleton instance
export const mockDatabase = new MockDatabase();

