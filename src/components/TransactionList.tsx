import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter,
  Calendar,
  User,
  CreditCard,
  Smartphone,
  ArrowUpDown,
  Eye,
  MoreHorizontal,
  Activity,
  Clock,
  DollarSign,
  Download,
  CheckCircle,
  XCircle,
  Loader2,
  AlertCircle
} from "lucide-react";
import Navigation from "./Navigation";
import { apiService } from "@/services/api";
import { Transaction, TransactionResponse } from "@/types/transaction";

// Transaction interface is now imported from types/transaction.ts

const TransactionList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof Transaction>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [filterPayment, setFilterPayment] = useState<string>("ALL");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  // Fetch transactions from API
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        search: searchTerm || undefined,
        paymentMethod: filterPayment !== "ALL" ? filterPayment : undefined,
        sortField: sortField,
        sortDirection: sortDirection,
        page: pagination.page,
        limit: pagination.limit
      };

      const response: TransactionResponse = await apiService.getTransactions(params);
      setTransactions(response.transactions);
      setPagination(prev => ({
        ...prev,
        total: response.total,
        totalPages: response.totalPages
      }));
    } catch (err) {
      // Only set error if it's not a network/connection issue
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch transactions';
      if (errorMessage.includes('fetch') || errorMessage.includes('network') || errorMessage.includes('connection')) {
        setError('Connection failed');
      } else {
        setError(errorMessage);
      }
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load transactions on component mount and when filters change
  useEffect(() => {
    fetchTransactions();
  }, [searchTerm, filterPayment, sortField, sortDirection, pagination.page]);

  const handleAction = async (action: string, transactionId: string) => {
    try {
      if (action === 'approve' || action === 'reject' || action === 'flag' || action === 'unflag') {
        await apiService.performTransactionAction(transactionId, action as any);
        // Refresh the transactions list
        fetchTransactions();
      } else {
        console.log(`${action} transaction ${transactionId}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to ${action} transaction`);
      console.error(`Error performing ${action} on transaction:`, err);
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Time,User ID,Username,Payment Method,Amount,Status,Risk Score,Description\n"
      + transactions.map(t => 
          `${t.date},${t.time},${t.userId},${t.username},${t.paymentMethod},${t.amount},${t.status},${t.riskScore},${t.description}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Transactions are now fetched from the API

  const handleSort = (field: keyof Transaction) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  // Reset to first page when filters change
  const handleFilterChange = (newFilter: string) => {
    setFilterPayment(newFilter);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleSearchChange = (newSearch: string) => {
    setSearchTerm(newSearch);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-success/20 text-success border-success/30';
      case 'PENDING': return 'bg-warning/20 text-warning border-warning/30';
      case 'FAILED': return 'bg-muted/20 text-muted-foreground border-muted/30';
      case 'FLAGGED': return 'bg-destructive/20 text-destructive border-destructive/30 animate-pulse-glow';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'CARD': return <CreditCard className="h-4 w-4" />;
      case 'NET_BANKING': return <DollarSign className="h-4 w-4" />;
      case 'CRYPTO': return <div className="h-4 w-4 rounded-full bg-primary"></div>;
      case 'WALLET': return <Smartphone className="h-4 w-4" />;
      default: return <CreditCard className="h-4 w-4" />;
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 0.7) return 'text-destructive';
    if (score >= 0.4) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Transaction Monitor
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Comprehensive view of all transactions with advanced filtering and risk analysis.
        </p>
      </div>

      {/* Filters and Search */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID, username, or description..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10 bg-muted/30 border-border"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Payment Method:</span>
              {['ALL', 'CARD', 'NET_BANKING', 'CRYPTO', 'WALLET'].map((method) => (
                <Button
                  key={method}
                  variant={filterPayment === method ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleFilterChange(method)}
                  className={filterPayment === method ? "cyber-button" : ""}
                >
                  {method.replace('_', ' ')}
                </Button>
              ))}
            </div>
            <Button 
              className="cyber-button"
              onClick={handleExport}
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Table */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-primary" />
              <span>Transaction History</span>
              <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                {pagination.total} transactions
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2 text-muted-foreground">Loading transactions...</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleSort('id')}
                        className="flex items-center space-x-1 hover:text-primary"
                      >
                        <span>Transaction ID</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    </th>
                    <th className="text-left p-4">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleSort('date')}
                        className="flex items-center space-x-1 hover:text-primary"
                      >
                        <span>Date & Time</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    </th>
                    <th className="text-left p-4">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleSort('username')}
                        className="flex items-center space-x-1 hover:text-primary"
                      >
                        <span>User</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    </th>
                    <th className="text-left p-4">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleSort('amount')}
                        className="flex items-center space-x-1 hover:text-primary"
                      >
                        <span>Amount</span>
                        <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    </th>
                    <th className="text-left p-4">Payment Method</th>
                    <th className="text-left p-4">Status</th>
                    <th className="text-left p-4">Risk Score</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-12">
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center">
                            <Activity className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <div className="text-center">
                            <h3 className="text-lg font-medium text-foreground mb-2">
                              {error ? 'Unable to load transactions' : 'No transactions found'}
                            </h3>
                            <p className="text-muted-foreground max-w-md">
                              {error 
                                ? 'The transaction service is currently unavailable. Please try again later or contact support if the issue persists.'
                                : 'No transactions match your current filters. Try adjusting your search criteria or create a new transaction.'
                              }
                            </p>
                            {error && (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="mt-4"
                                onClick={() => {
                                  setError(null);
                                  fetchTransactions();
                                }}
                              >
                                <Activity className="h-4 w-4 mr-2" />
                                Retry
                              </Button>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    transactions.map((txn) => (
                  <tr 
                    key={txn.id} 
                    className="border-b border-border hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{txn.id}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">{txn.description}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm">{txn.date}</p>
                          <p className="text-xs text-muted-foreground">{txn.time}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{txn.username}</p>
                          <p className="text-xs text-muted-foreground">{txn.userId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-lg">${txn.amount.toLocaleString()}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        {getPaymentIcon(txn.paymentMethod)}
                        <span className="text-sm">{txn.paymentMethod.replace('_', ' ')}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={getStatusBadgeColor(txn.status)} variant="outline">
                        {txn.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className={`h-2 w-16 bg-muted rounded-full overflow-hidden`}>
                          <div 
                            className={`h-full transition-all ${getRiskColor(txn.riskScore) === 'text-destructive' ? 'bg-destructive' : getRiskColor(txn.riskScore) === 'text-warning' ? 'bg-warning' : 'bg-success'}`}
                            style={{ width: `${txn.riskScore * 100}%` }}
                          ></div>
                        </div>
                        <span className={`text-sm font-medium ${getRiskColor(txn.riskScore)}`}>
                          {(txn.riskScore * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-1">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-success border-success/30 hover:bg-success/20"
                          onClick={() => handleAction('approve', txn.id)}
                        >
                          <CheckCircle className="h-3 w-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-destructive border-destructive/30 hover:bg-destructive/20"
                          onClick={() => handleAction('reject', txn.id)}
                        >
                          <XCircle className="h-3 w-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-primary border-primary/30 hover:bg-primary/20"
                          onClick={() => handleAction('view', txn.id)}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Pagination */}
          {!loading && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-muted-foreground">
                Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} transactions
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                >
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default TransactionList;