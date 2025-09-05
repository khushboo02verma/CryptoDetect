import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Search, 
  Filter,
  Calendar,
  User,
  CreditCard,
  Smartphone,
  TrendingUp,
  Eye,
  MoreHorizontal,
  AlertCircle,
  Clock,
  DollarSign
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Navigation from "./Navigation";

interface Alert {
  id: string;
  timestamp: string;
  userId: string;
  username: string;
  amount: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  deviceBehavior: string;
  anomalyReason: string;
  status: 'ACTIVE' | 'INVESTIGATING' | 'RESOLVED' | 'FALSE_POSITIVE';
  paymentMethod: 'CARD' | 'BANK_TRANSFER' | 'CRYPTO';
}

const AlertsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRisk, setSelectedRisk] = useState<string>("ALL");
  const [showAllAlerts, setShowAllAlerts] = useState(false);

  // Mock alert data
  const alerts: Alert[] = [
    {
      id: "ALT_001",
      timestamp: "2024-01-15T14:30:22Z",
      userId: "USR_7834",
      username: "crypto_trader_99",
      amount: 25000,
      riskLevel: 'HIGH',
      deviceBehavior: "Multiple login attempts from different IPs",
      anomalyReason: "Rapid successive large transactions outside normal pattern",
      status: 'ACTIVE',
      paymentMethod: 'CRYPTO'
    },
    {
      id: "ALT_002", 
      timestamp: "2024-01-15T14:25:15Z",
      userId: "USR_5621",
      username: "john_doe_trader",
      amount: 8500,
      riskLevel: 'MEDIUM',
      deviceBehavior: "New device login without 2FA",
      anomalyReason: "Transaction amount 300% above user average",
      status: 'INVESTIGATING',
      paymentMethod: 'CARD'
    },
    {
      id: "ALT_003",
      timestamp: "2024-01-15T14:20:08Z", 
      userId: "USR_9123",
      username: "alice_crypto",
      amount: 45000,
      riskLevel: 'HIGH',
      deviceBehavior: "Automated trading behavior detected",
      anomalyReason: "Wallet address flagged in money laundering database",
      status: 'ACTIVE',
      paymentMethod: 'CRYPTO'
    },
    {
      id: "ALT_004",
      timestamp: "2024-01-15T14:15:42Z",
      userId: "USR_2445",
      username: "forex_king",
      amount: 3200,
      riskLevel: 'MEDIUM',
      deviceBehavior: "VPN usage detected",
      anomalyReason: "Transaction during unusual hours (3 AM local time)",
      status: 'RESOLVED',
      paymentMethod: 'BANK_TRANSFER'
    },
    {
      id: "ALT_005",
      timestamp: "2024-01-15T14:10:33Z",
      userId: "USR_8876",
      username: "day_trader_pro",
      amount: 12750,
      riskLevel: 'HIGH',
      deviceBehavior: "Screen recording software active",
      anomalyReason: "Suspicious withdrawal pattern to high-risk jurisdiction",
      status: 'INVESTIGATING',
      paymentMethod: 'CRYPTO'
    }
  ];

  // Mock chart data for alerts trend
  const alertTrendData = [
    { date: '2024-01-08', high: 12, medium: 25, low: 8 },
    { date: '2024-01-09', high: 8, medium: 30, low: 12 },
    { date: '2024-01-10', high: 15, medium: 28, low: 6 },
    { date: '2024-01-11', high: 22, medium: 35, low: 15 },
    { date: '2024-01-12', high: 18, medium: 22, low: 9 },
    { date: '2024-01-13', high: 25, medium: 40, low: 18 },
    { date: '2024-01-14', high: 20, medium: 32, low: 11 },
    { date: '2024-01-15', high: 28, medium: 45, low: 14 },
  ];

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.anomalyReason.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRisk = selectedRisk === "ALL" || alert.riskLevel === selectedRisk;
    
    return matchesSearch && matchesRisk;
  });

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'HIGH': return 'bg-destructive/20 text-destructive border-destructive/30 animate-pulse-glow';
      case 'MEDIUM': return 'bg-warning/20 text-warning border-warning/30';
      case 'LOW': return 'bg-success/20 text-success border-success/30';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-destructive/20 text-destructive border-destructive/30';
      case 'INVESTIGATING': return 'bg-warning/20 text-warning border-warning/30';
      case 'RESOLVED': return 'bg-success/20 text-success border-success/30';
      case 'FALSE_POSITIVE': return 'bg-muted/20 text-muted-foreground border-muted/30';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'CARD': return <CreditCard className="h-4 w-4" />;
      case 'BANK_TRANSFER': return <DollarSign className="h-4 w-4" />;
      case 'CRYPTO': return <div className="h-4 w-4 rounded-full bg-primary"></div>;
      default: return <CreditCard className="h-4 w-4" />;
    }
  };

  const handleViewAll = () => {
    setShowAllAlerts(!showAllAlerts);
  };

  const displayedAlerts = showAllAlerts ? alerts : alerts.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Alert Management
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Monitor and manage high-risk transaction alerts with real-time threat intelligence.
        </p>
      </div>

      {/* Alert Trend Chart */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>Alert Trends (Last 7 Days)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={alertTrendData}>
                <defs>
                  <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMedium" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--warning))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--warning))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="high"
                  stackId="1"
                  stroke="hsl(var(--destructive))"
                  fillOpacity={1}
                  fill="url(#colorHigh)"
                />
                <Area
                  type="monotone"
                  dataKey="medium"
                  stackId="1"
                  stroke="hsl(var(--warning))"
                  fillOpacity={1}
                  fill="url(#colorMedium)"
                />
                <Area
                  type="monotone"
                  dataKey="low"
                  stackId="1"
                  stroke="hsl(var(--success))"
                  fillOpacity={1}
                  fill="url(#colorLow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters and Search */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search alerts by ID, username, or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-muted/30 border-border"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Risk Level:</span>
              {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((risk) => (
                <Button
                  key={risk}
                  variant={selectedRisk === risk ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedRisk(risk)}
                  className={selectedRisk === risk ? "cyber-button" : ""}
                >
                  {risk}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <span>Active Alerts</span>
              <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30">
                {filteredAlerts.filter(alert => alert.status === 'ACTIVE').length} Active
              </Badge>
            </div>
              <Button 
                className="cyber-button"
                onClick={handleViewAll}
              >
                <Eye className="h-4 w-4 mr-2" />
                {showAllAlerts ? 'Show Less' : 'View All'}
              </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
              {displayedAlerts.filter(alert => 
                selectedRisk === "ALL" || alert.riskLevel === selectedRisk
              ).filter(alert =>
                alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                alert.username.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((alert) => (
              <div key={alert.id} className="p-6 rounded-lg bg-muted/20 border border-border hover:border-primary/30 transition-all neon-glow">
                <div className="grid lg:grid-cols-6 gap-4 items-center">
                  {/* Alert ID & Status */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className={`h-4 w-4 ${alert.riskLevel === 'HIGH' ? 'text-destructive animate-pulse' : alert.riskLevel === 'MEDIUM' ? 'text-warning' : 'text-success'}`} />
                      <span className="font-medium">{alert.id}</span>
                    </div>
                    <Badge className={getRiskBadgeColor(alert.riskLevel)} variant="outline">
                      {alert.riskLevel} RISK
                    </Badge>
                  </div>

                  {/* User Info */}
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{alert.username}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">ID: {alert.userId}</p>
                  </div>

                  {/* Transaction Details */}
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      {getPaymentIcon(alert.paymentMethod)}
                      <span className="font-bold text-lg">${alert.amount.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{alert.paymentMethod}</p>
                  </div>

                  {/* Timestamp */}
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {new Date(alert.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </p>
                  </div>

                  {/* Anomaly Reason */}
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Anomaly:</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{alert.anomalyReason}</p>
                    <p className="text-xs text-muted-foreground mt-1">Device: {alert.deviceBehavior}</p>
                  </div>

                  {/* Status & Actions */}
                  <div className="space-y-2">
                    <Badge className={getStatusBadgeColor(alert.status)} variant="outline">
                      {alert.status.replace('_', ' ')}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline" className="neon-glow">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" className="neon-glow">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="glass-card text-center">
          <CardContent className="p-6">
            <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4 animate-pulse" />
            <h3 className="text-2xl font-bold text-destructive">
              {alerts.filter(a => a.riskLevel === 'HIGH').length}
            </h3>
            <p className="text-muted-foreground">High Risk Alerts</p>
          </CardContent>
        </Card>
        
        <Card className="glass-card text-center">
          <CardContent className="p-6">
            <AlertCircle className="h-12 w-12 text-warning mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-warning">
              {alerts.filter(a => a.riskLevel === 'MEDIUM').length}
            </h3>
            <p className="text-muted-foreground">Medium Risk Alerts</p>
          </CardContent>
        </Card>
        
        <Card className="glass-card text-center">
          <CardContent className="p-6">
            <Eye className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-primary">
              {alerts.filter(a => a.status === 'INVESTIGATING').length}
            </h3>
            <p className="text-muted-foreground">Under Investigation</p>
          </CardContent>
        </Card>
        
        <Card className="glass-card text-center">
          <CardContent className="p-6">
            <DollarSign className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-accent">
              ${alerts.reduce((sum, alert) => sum + alert.amount, 0).toLocaleString()}
            </h3>
            <p className="text-muted-foreground">Total Alert Value</p>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
};

export default AlertsPage;