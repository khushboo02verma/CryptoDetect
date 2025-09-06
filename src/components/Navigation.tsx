import { Link, useLocation } from "react-router-dom";
import { 
  Shield, 
  BarChart3, 
  Search, 
  Activity, 
  AlertCircle, 
  Eye,
  LogIn,
  Target
} from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navigationItems = [
    { path: "/", label: "Dashboard", icon: BarChart3 },
    { path: "/analyzer", label: "Transaction Analyzer", icon: Search },
    { path: "/transactions", label: "Transaction Page", icon: Activity },
    { path: "/alerts", label: "Alerts", icon: AlertCircle },
    { path: "/cipher-watch", label: "Cipher Watch", icon: Target },
    { path: "/decision-detail", label: "Decision Detail", icon: Eye },
  ];

  return (
    <nav className="glass-card border-b border-card-border mb-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Shield className="h-8 w-8 text-primary animate-pulse-glow" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CryptoDetect
            </h1>
          </div>
          <div className="flex items-center space-x-6">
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
                        ? "bg-primary/20 text-primary border border-primary/30 neon-glow" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden md:block">{item.label}</span>
                  </Link>
                );
              })}
            </div>
            
            {/* Login Button */}
            <Link
              to="/login"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                location.pathname === "/login"
                  ? "bg-primary/20 text-primary border border-primary/30 neon-glow"
                  : "cyber-button text-primary hover:text-primary-foreground"
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span className="hidden md:block">Login</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;