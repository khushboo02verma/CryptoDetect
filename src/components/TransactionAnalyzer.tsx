import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Activity,
  BarChart3,
  Shield,
  Eye
} from "lucide-react";
import Navigation from "./Navigation";

interface AnalysisResult {
  transactionId: string;
  anomalyScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  reason: string;
  decision: 'APPROVED' | 'FLAGGED' | 'BLOCKED';
  amount: number;
  timestamp: string;
}

const TransactionAnalyzer = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/csv') {
      setUploadedFile(file);
      setResults([]);
    }
  };

  const analyzeTransactions = async () => {
    if (!uploadedFile) return;
    
    setIsAnalyzing(true);
    setProgress(0);

    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate analysis completion after 2 seconds
    setTimeout(() => {
      setIsAnalyzing(false);
      setProgress(100);
      
      // Mock results
      const mockResults: AnalysisResult[] = [
        {
          transactionId: "TX_2024_001",
          anomalyScore: 0.95,
          riskLevel: 'HIGH',
          reason: "Unusual transaction pattern detected - rapid successive transfers",
          decision: 'BLOCKED',
          amount: 25000,
          timestamp: "2024-01-15T14:30:00Z"
        },
        {
          transactionId: "TX_2024_002",
          anomalyScore: 0.67,
          riskLevel: 'MEDIUM',
          reason: "Transaction amount exceeds normal user behavior",
          decision: 'FLAGGED',
          amount: 8500,
          timestamp: "2024-01-15T14:25:00Z"
        },
        {
          transactionId: "TX_2024_003",
          anomalyScore: 0.15,
          riskLevel: 'LOW',
          reason: "Normal transaction pattern",
          decision: 'APPROVED',
          amount: 150,
          timestamp: "2024-01-15T14:20:00Z"
        },
        {
          transactionId: "TX_2024_004",
          anomalyScore: 0.82,
          riskLevel: 'HIGH',
          reason: "Suspicious wallet address involved in previous fraudulent activities",
          decision: 'BLOCKED',
          amount: 15750,
          timestamp: "2024-01-15T14:15:00Z"
        },
        {
          transactionId: "TX_2024_005",
          anomalyScore: 0.43,
          riskLevel: 'MEDIUM',
          reason: "Transaction during unusual hours",
          decision: 'FLAGGED',
          amount: 3200,
          timestamp: "2024-01-15T14:10:00Z"
        }
      ];
      
      setResults(mockResults);
    }, 2000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'HIGH': return 'text-destructive';
      case 'MEDIUM': return 'text-warning';
      case 'LOW': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'APPROVED': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'FLAGGED': return <AlertTriangle className="h-4 w-4 text-warning" />;
      case 'BLOCKED': return <XCircle className="h-4 w-4 text-destructive" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'APPROVED': return 'bg-success/20 text-success border-success/30';
      case 'FLAGGED': return 'bg-warning/20 text-warning border-warning/30';
      case 'BLOCKED': return 'bg-destructive/20 text-destructive border-destructive/30';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Transaction Analyzer
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Upload your transaction data and let our AI analyze patterns to detect potential fraud and anomalies.
        </p>
      </div>

      {/* Upload Section */}
      <Card className="glass-card neon-glow">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Upload className="h-5 w-5 text-primary" />
            <span>Upload Transaction Data</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center space-y-4">
            <FileText className="h-16 w-16 text-primary mx-auto opacity-60" />
            <div>
              <p className="text-lg font-medium">Drop your CSV file here or click to browse</p>
              <p className="text-sm text-muted-foreground">Supports CSV files up to 50MB</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button 
              onClick={() => fileInputRef.current?.click()}
              className="cyber-button"
            >
              Choose File
            </Button>
          </div>

          {uploadedFile && (
            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">{uploadedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button 
                onClick={analyzeTransactions}
                disabled={isAnalyzing}
                className="cyber-button"
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analyze
                  </>
                )}
              </Button>
            </div>
          )}

          {isAnalyzing && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Analyzing transactions...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Section */}
      {results.length > 0 && (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Analysis Results</span>
              <span className="text-sm font-normal text-muted-foreground">
                ({results.length} transactions analyzed)
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {results.map((result, index) => (
                <div 
                  key={result.transactionId}
                  className="p-6 rounded-lg bg-muted/20 border border-border hover:border-primary/30 transition-all"
                >
                  <div className="grid md:grid-cols-4 gap-4 items-center">
                    <div>
                      <p className="font-medium text-foreground">{result.transactionId}</p>
                      <p className="text-sm text-muted-foreground">
                        ${result.amount.toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Anomaly Score</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress value={result.anomalyScore * 100} className="flex-1 h-2" />
                        <span className="text-sm font-medium">
                          {(result.anomalyScore * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold text-center border ${
                        result.riskLevel === 'HIGH' 
                          ? 'bg-destructive/20 text-destructive border-destructive/30'
                          : result.riskLevel === 'MEDIUM'
                          ? 'bg-warning/20 text-warning border-warning/30'
                          : 'bg-success/20 text-success border-success/30'
                      }`}>
                        {result.riskLevel} RISK
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold text-center border ${getDecisionColor(result.decision)}`}>
                        <div className="flex items-center justify-center space-x-1">
                          {getDecisionIcon(result.decision)}
                          <span>{result.decision}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Reason:</p>
                      <p className="text-sm">{result.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Stats */}
      {results.length > 0 && (
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-success">
                {results.filter(r => r.decision === 'APPROVED').length}
              </h3>
              <p className="text-muted-foreground">Approved Transactions</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <AlertTriangle className="h-12 w-12 text-warning mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-warning">
                {results.filter(r => r.decision === 'FLAGGED').length}
              </h3>
              <p className="text-muted-foreground">Flagged for Review</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <XCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-destructive">
                {results.filter(r => r.decision === 'BLOCKED').length}
              </h3>
              <p className="text-muted-foreground">Blocked Transactions</p>
            </CardContent>
          </Card>
        </div>
      )}
      </div>
    </div>
  );
};

export default TransactionAnalyzer;