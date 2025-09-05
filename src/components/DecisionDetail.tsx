import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  MousePointer, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  Timer,
  Zap,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "./Navigation";

const DecisionDetail = () => {
  const [cursorCount, setCursorCount] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [activityData, setActivityData] = useState<{ time: string; count: number }[]>([]);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Simulate real-time cursor activity
  useEffect(() => {
    const interval = setInterval(() => {
      const newCount = Math.floor(Math.random() * 10) + 1;
      const newVelocity = (Math.random() - 0.5) * 20;
      
      setCursorCount(prev => prev + newCount);
      setVelocity(newVelocity);
      
      const currentTime = new Date().toLocaleTimeString();
      setActivityData(prev => {
        const newData = [...prev, { time: currentTime, count: newCount }];
        return newData.slice(-20); // Keep last 20 entries
      });
      
      setRotationAngle(prev => prev + 10);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const maxCount = Math.max(...activityData.map(d => d.count), 1);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent mb-2">
              Decision Detail Analytics
            </h1>
            <p className="text-muted-foreground text-lg">
              Real-time cursor activity monitoring and velocity analysis
            </p>
          </div>
          <Link to="/analyzer">
            <Button variant="outline" className="neon-glow border-primary/30 text-primary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Analyzer
            </Button>
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card neon-glow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Cursor Count
              </CardTitle>
              <MousePointer className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{cursorCount}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Active cursor movements detected
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card neon-glow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Cursor Velocity
              </CardTitle>
              {velocity > 0 ? (
                <TrendingUp className="h-5 w-5 text-success" />
              ) : (
                <TrendingDown className="h-5 w-5 text-destructive" />
              )}
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${velocity > 0 ? 'text-success' : 'text-destructive'}`}>
                {velocity > 0 ? '+' : ''}{velocity.toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {velocity > 0 ? 'Increasing' : 'Decreasing'} activity rate
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card neon-glow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Status
              </CardTitle>
              <Activity className="h-5 w-5 text-warning animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-warning">ACTIVE</div>
              <p className="text-xs text-muted-foreground mt-1">
                Real-time monitoring enabled
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Real-time Graph */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-accent" />
                <span>Real-time Cursor Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="h-64 relative">
                  <svg className="w-full h-full" viewBox="0 0 400 200">
                    {/* Grid lines */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Activity bars */}
                    {activityData.map((data, index) => {
                      const x = (index / (activityData.length - 1)) * 380 + 10;
                      const height = (data.count / maxCount) * 150;
                      const y = 180 - height;
                      
                      return (
                        <g key={index}>
                          <rect
                            x={x - 8}
                            y={y}
                            width="16"
                            height={height}
                            fill={`hsl(${270 + (data.count / maxCount) * 60} 100% 70%)`}
                            className="animate-scale-in"
                          />
                          <circle
                            cx={x}
                            cy={y}
                            r="3"
                            fill="hsl(var(--primary))"
                            className="animate-pulse-glow"
                          />
                        </g>
                      );
                    })}
                    
                    {/* Glow effect */}
                    <defs>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge> 
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                  </svg>
                </div>
                
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Activity Count</span>
                  <span>Time →</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3D Ethereum Coin */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Timer className="h-5 w-5 text-accent" />
                <span>Crypto Analysis Engine</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center h-64">
              <div className="relative">
                {/* 3D Ethereum Coin */}
                <div 
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-warning to-accent relative shadow-2xl"
                  style={{
                    transform: `rotateY(${rotationAngle}deg) rotateX(15deg)`,
                    transition: 'transform 2s ease-in-out',
                    boxShadow: '0 10px 30px hsl(var(--warning) / 0.4), inset 0 5px 20px rgba(255,255,255,0.2)'
                  }}
                >
                  {/* Ethereum Symbol */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl font-bold text-black">Ξ</div>
                  </div>
                  
                  {/* Shine effect */}
                  <div 
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    style={{
                      transform: `translateX(${Math.sin(rotationAngle * Math.PI / 180) * 20}px)`,
                      width: '30%',
                      left: '35%'
                    }}
                  />
                </div>
                
                {/* Floating particles */}
                <div className="absolute -inset-8">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-primary rounded-full animate-pulse-glow"
                      style={{
                        top: `${Math.sin((rotationAngle + i * 60) * Math.PI / 180) * 40 + 50}%`,
                        left: `${Math.cos((rotationAngle + i * 60) * Math.PI / 180) * 40 + 50}%`,
                        animationDelay: `${i * 0.2}s`
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-lg font-semibold text-foreground">Analysis Engine Active</p>
                <p className="text-sm text-muted-foreground">Processing transaction patterns</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analytics */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Velocity Analysis Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Normal Activity</span>
                </div>
                <div className="text-xl font-bold text-success">78%</div>
              </div>
              
              <div className="glass-card p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Suspicious</span>
                </div>
                <div className="text-xl font-bold text-warning">15%</div>
              </div>
              
              <div className="glass-card p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-destructive rounded-full"></div>
                  <span className="text-sm text-muted-foreground">High Risk</span>
                </div>
                <div className="text-xl font-bold text-destructive">7%</div>
              </div>
              
              <div className="glass-card p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Processing</span>
                </div>
                <div className="text-xl font-bold text-primary animate-pulse">Live</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DecisionDetail;