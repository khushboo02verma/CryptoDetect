import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  AlertTriangle, 
  TrendingUp, 
  Activity,
  Search,
  Upload,
  Users,
  Eye,
  BarChart3,
  AlertCircle,
  CheckCircle,
  XCircle
} from "lucide-react";
import dashboardHero from "@/assets/dashboard-hero.png";

const Dashboard = () => {
  const location = useLocation();
  const [activeMetric, setActiveMetric] = useState(0);

  const metrics = [
    { 
      title: "Total Transactions", 
      value: "12,847", 
      change: "+8.2%", 
      icon: Activity,
      color: "text-primary"
    },
    { 
      title: "High Risk Alerts", 
      value: "23", 
      change: "-12.5%", 
      icon: AlertTriangle,
      color: "text-destructive"
    },
    { 
      title: "Anomalies Detected", 
      value: "156", 
      change: "+5.1%", 
      icon: Eye,
      color: "text-warning"
    },
    { 
      title: "Prevention Rate", 
      value: "94.7%", 
      change: "+2.3%", 
      icon: Shield,
      color: "text-success"
    }
  ];

  const recentAlerts = [
    { id: "TX001", risk: "HIGH", amount: "$15,250", time: "2 min ago", status: "investigating" },
    { id: "TX002", risk: "MEDIUM", amount: "$8,900", time: "5 min ago", status: "resolved" },
    { id: "TX003", risk: "HIGH", amount: "$22,100", time: "8 min ago", status: "blocked" },
  ];

  const navigationItems = [
    { path: "/", label: "Dashboard", icon: BarChart3 },
    { path: "/analyzer", label: "Transaction Analyzer", icon: Search },
    { path: "/transactions", label: "Transactions", icon: Activity },
    { path: "/alerts", label: "Alerts", icon: AlertCircle },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="glass-card border-b border-card-border mb-8">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-primary animate-pulse-glow" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CriminalAI
              </h1>
            </div>
            <div className="flex space-x-6">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                      isActive 
                        ? "bg-primary/20 text-primary border border-primary/30" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden md:block">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {/* Hero Section */}
        <div className="glass-card p-8 neon-glow">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Advanced Crypto Crime Detection
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Protect your organization with AI-powered transaction analysis and real-time threat detection.
              </p>
              <div className="flex space-x-4">
                <Button className="cyber-button">
                  <Upload className="h-4 w-4 mr-2" />
                  Analyze Transactions
                </Button>
                <Button variant="outline" className="neon-glow border-primary/30 text-primary">
                  View Reports
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={dashboardHero} 
                alt="Crypto Security Dashboard"
                className="rounded-lg animate-float"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card 
                key={metric.title}
                className={`glass-card neon-glow cursor-pointer transition-all hover:scale-105 ${
                  activeMetric === index ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setActiveMetric(index)}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.title}
                  </CardTitle>
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{metric.value}</div>
                  <p className={`text-xs ${metric.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                    {metric.change} from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Alerts */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <span>Recent High-Risk Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border">
                  <div className="flex items-center space-x-4">
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${
                      alert.risk === 'HIGH' 
                        ? 'bg-destructive/20 text-destructive' 
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {alert.risk}
                    </div>
                    <div>
                      <p className="font-medium">{alert.id}</p>
                      <p className="text-sm text-muted-foreground">{alert.amount}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">{alert.time}</span>
                    {alert.status === 'resolved' && <CheckCircle className="h-4 w-4 text-success" />}
                    {alert.status === 'blocked' && <XCircle className="h-4 w-4 text-destructive" />}
                    {alert.status === 'investigating' && <Activity className="h-4 w-4 text-warning animate-pulse" />}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="glass-card neon-glow hover:scale-105 transition-transform cursor-pointer">
            <CardContent className="p-6 text-center">
              <Upload className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Upload Transaction Data</h3>
              <p className="text-sm text-muted-foreground">Analyze CSV files for potential fraud</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card neon-glow hover:scale-105 transition-transform cursor-pointer">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold mb-2">View Analytics</h3>
              <p className="text-sm text-muted-foreground">Real-time transaction insights</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card neon-glow hover:scale-105 transition-transform cursor-pointer">
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Manage Users</h3>
              <p className="text-sm text-muted-foreground">Configure access and permissions</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;