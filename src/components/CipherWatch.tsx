import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Loader2,
  Shield,
  Zap,
  Target,
  Activity
} from "lucide-react";
import Navigation from "./Navigation";

interface AnalysisResult {
  level: string;
  explanation: string;
}

const CipherWatch = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeQuery = async () => {
    if (!query.trim()) {
      setError("Please enter a wallet address or transaction hash");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    // Simulate API call with mock data
    setTimeout(() => {
      try {
        const queryLower = query.toLowerCase().trim();
        let result: AnalysisResult;

        // Check for mixer/privacy/anonymizing services
        if (anyKeywordInQuery(queryLower, ["mixer", "privacy", "anon", "tornado", "coinjoin", "wasabi", "samourai"])) {
          result = {
            level: "High Risk",
            explanation: "Address linked to mixers or anonymizing services."
          };
        }
        // Check for unusual transaction patterns
        else if (queryLower.startsWith("0xdead")) {
          result = {
            level: "Suspicious",
            explanation: "Unusual transaction pattern detected."
          };
        }
        // Check for burn/destroy patterns
        else if (anyKeywordInQuery(queryLower, ["burn", "destroy", "null"])) {
          result = {
            level: "Suspicious",
            explanation: "Transaction involves burning or destroying tokens."
          };
        }
        // Check for unusual zero patterns
        else if (queryLower.startsWith("0x000000") || queryLower.endsWith("000000")) {
          result = {
            level: "Suspicious",
            explanation: "Address contains unusual zero patterns."
          };
        }
        // Check for known suspicious patterns
        else if (anyKeywordInQuery(queryLower, ["0x1234", "0xabcd", "0xfeed", "0xbeef"])) {
          result = {
            level: "Suspicious",
            explanation: "Address contains suspicious hexadecimal patterns."
          };
        }
        // Default case - no suspicious activity detected
        else {
          result = {
            level: "Normal",
            explanation: "No suspicious cipher usage detected."
          };
        }

        setResult(result);
      } catch (err) {
        setError("Analysis failed. Please try again.");
        console.error("Analysis error:", err);
      } finally {
        setLoading(false);
      }
    }, 1000); // Simulate 1 second delay
  };

  // Helper function to check if any keyword is in the query
  const anyKeywordInQuery = (query: string, keywords: string[]): boolean => {
    return keywords.some(keyword => query.includes(keyword));
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case "High Risk":
        return "bg-destructive/20 text-destructive border-destructive/30 animate-pulse-glow";
      case "Suspicious":
        return "bg-warning/20 text-warning border-warning/30";
      case "Normal":
        return "bg-success/20 text-success border-success/30";
      default:
        return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "High Risk":
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case "Suspicious":
        return <XCircle className="h-5 w-5 text-warning" />;
      case "Normal":
        return <CheckCircle className="h-5 w-5 text-success" />;
      default:
        return <Shield className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      analyzeQuery();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Cipher Watch 🔎
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See through the cipher — spot hidden crimes in seconds.
          </p>
        </div>

        {/* Analysis Input */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>Cipher Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="query" className="text-sm font-medium text-foreground">
                Wallet Address or Transaction Hash
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="query"
                  placeholder="Enter wallet address or transaction hash (e.g., 0x1234... or 0xdead...)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 bg-muted/30 border-border"
                  disabled={loading}
                />
              </div>
            </div>

            <Button
              onClick={analyzeQuery}
              disabled={loading || !query.trim()}
              className="w-full cyber-button h-12 text-base font-medium"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Analyze
                </>
              )}
            </Button>

            {error && (
              <div className="p-4 rounded-lg bg-destructive/20 border border-destructive/30 text-destructive flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Result */}
        {result && (
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-primary" />
                <span>Analysis Result</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getRiskIcon(result.level)}
                  <span className="text-lg font-semibold">Risk Level:</span>
                </div>
                <Badge className={getRiskBadgeColor(result.level)} variant="outline">
                  {result.level}
                </Badge>
              </div>
              
              <div className="p-4 rounded-lg bg-muted/20 border border-border">
                <h4 className="font-medium text-foreground mb-2">Explanation:</h4>
                <p className="text-muted-foreground">{result.explanation}</p>
              </div>

              <div className="p-4 rounded-lg bg-muted/10 border border-border">
                <h4 className="font-medium text-foreground mb-2">Analyzed Query:</h4>
                <code className="text-sm text-muted-foreground break-all">{query}</code>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Advanced Detection</h3>
              <p className="text-sm text-muted-foreground">
                Sophisticated algorithms detect mixer usage, privacy services, and suspicious patterns.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <Eye className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Real-time Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Instant analysis of wallet addresses and transaction hashes for immediate threat assessment.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass-card text-center">
            <CardContent className="p-6">
              <Zap className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">
                Get results in seconds with our optimized cipher analysis engine.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detection Rules */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>Detection Rules</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Badge className="bg-destructive/20 text-destructive border-destructive/30">High Risk</Badge>
                <div>
                  <p className="font-medium">Mixer & Privacy Services</p>
                  <p className="text-sm text-muted-foreground">
                    Detects addresses linked to mixers, privacy coins, anonymizing services, and privacy-focused platforms.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Badge className="bg-warning/20 text-warning border-warning/30">Suspicious</Badge>
                <div>
                  <p className="font-medium">Unusual Patterns</p>
                  <p className="text-sm text-muted-foreground">
                    Identifies suspicious transaction patterns, burn addresses, and unusual hexadecimal sequences.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Badge className="bg-success/20 text-success border-success/30">Normal</Badge>
                <div>
                  <p className="font-medium">Clean Addresses</p>
                  <p className="text-sm text-muted-foreground">
                    Standard wallet addresses and transactions with no detected suspicious activity.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CipherWatch;
