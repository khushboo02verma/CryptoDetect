import { useState } from "react";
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
  XCircle
} from "lucide-react";
import Navigation from "./Navigation";

interface Transaction {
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
}

const TransactionList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof Transaction>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [filterPayment, setFilterPayment] = useState<string>("ALL");

  const handleAction = (action: string, transactionId: string) => {
    console.log(`${action} transaction ${transactionId}`);
    // Here you would implement the actual action logic
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Time,User ID,Payment Method,Amount,Status,Risk Level\n"
      + transactions.map(t => 
          `${t.date},${t.time},${t.userId},${t.paymentMethod},${t.amount},${t.status},${t.riskScore}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Mock transaction data
  const transactions: Transaction[] = [
    {
      id: "TXN_001",
      date: "2024-01-15",
      time: "14:30:22",
      userId: "USR_7834",
      username: "crypto_trader_99",
      amount: 25000,
      paymentMethod: 'CRYPTO',
      status: 'FLAGGED',
      description: "Bitcoin transfer to external wallet",
      riskScore: 0.95
    },
    {
      id: "TXN_002",
      date: "2024-01-15",
      time: "14:25:15",
      userId: "USR_5621",
      username: "john_doe_trader",
      amount: 8500,
      paymentMethod: 'CARD',
      status: 'COMPLETED',
      description: "Cryptocurrency purchase",
      riskScore: 0.25
    },
    {
      id: "TXN_003",
      date: "2024-01-15",
      time: "14:20:08",
      userId: "USR_9123",
      username: "alice_crypto",
      amount: 45000,
      paymentMethod: 'NET_BANKING',
      status: 'PENDING',
      description: "Large deposit for trading",
      riskScore: 0.78
    },
    {
      id: "TXN_004",
      date: "2024-01-15",
      time: "14:15:42",
      userId: "USR_2445",
      username: "forex_king",
      amount: 3200,
      paymentMethod: 'WALLET',
      status: 'COMPLETED',
      description: "Withdrawal to digital wallet",
      riskScore: 0.15
    },
    {
      id: "TXN_005",
      date: "2024-01-15",
      time: "14:10:33",
      userId: "USR_8876",
      username: "day_trader_pro",
      amount: 12750,
      paymentMethod: 'CRYPTO',
      status: 'FAILED',
      description: "Failed cryptocurrency transfer",
      riskScore: 0.60
    },
    {
      id: "TXN_006",
      date: "2024-01-15",
      time: "13:45:18",
      userId: "USR_1234",
      username: "investor_jane",
      amount: 5500,
      paymentMethod: 'CARD',
      status: 'COMPLETED',
      description: "Ethereum purchase",
      riskScore: 0.10
    },
    {
      id: "TXN_007",
      date: "2024-01-15",
      time: "13:30:55",
      userId: "USR_9876",
      username: "whale_trader",
      amount: 75000,
      paymentMethod: 'NET_BANKING',
      status: 'FLAGGED',
      description: "Large institutional transfer",
      riskScore: 0.88
    },
    {
      id: "TXN_008",
      date: "2024-01-15",
      time: "13:15:22",
      userId: "USR_5555",
      username: "crypto_newbie",
      amount: 250,
      paymentMethod: 'CARD',
      status: 'COMPLETED',
      description: "First-time crypto purchase",
      riskScore: 0.05
    }
  ];

  const handleSort = (field: keyof Transaction) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const filteredAndSortedTransactions = transactions
    .filter(txn => {
      const matchesSearch = 
        txn.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        txn.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesPayment = filterPayment === "ALL" || txn.paymentMethod === filterPayment;
      
      return matchesSearch && matchesPayment;
    })
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === "asc" 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }
      
      return 0;
    });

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
                onChange={(e) => setSearchTerm(e.target.value)}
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
                  onClick={() => setFilterPayment(method)}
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
                {filteredAndSortedTransactions.length} transactions
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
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
                {filteredAndSortedTransactions.map((txn) => (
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
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default TransactionList;