import { Router, Request, Response } from 'express';

const router = Router();

interface AnalyzeRequest {
  query: string;
}

interface AnalyzeResponse {
  level: string;
  explanation: string;
}

// POST /api/cipher/analyze - Analyze cipher for suspicious patterns
router.post('/analyze', (req: Request, res: Response) => {
  try {
    const { query }: AnalyzeRequest = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Query field is required and must be a string'
      });
    }

    const queryLower = query.toLowerCase().trim();

    // Check for mixer/privacy/anonymizing services
    if (anyKeywordInQuery(queryLower, ["mixer", "privacy", "anon", "tornado", "coinjoin", "wasabi", "samourai"])) {
      return res.json({
        level: "High Risk",
        explanation: "Address linked to mixers or anonymizing services."
      });
    }

    // Check for unusual transaction patterns
    if (queryLower.startsWith("0xdead")) {
      return res.json({
        level: "Suspicious",
        explanation: "Unusual transaction pattern detected."
      });
    }

    // Check for burn/destroy patterns
    if (anyKeywordInQuery(queryLower, ["burn", "destroy", "null"])) {
      return res.json({
        level: "Suspicious",
        explanation: "Transaction involves burning or destroying tokens."
      });
    }

    // Check for unusual zero patterns
    if (queryLower.startsWith("0x000000") || queryLower.endsWith("000000")) {
      return res.json({
        level: "Suspicious",
        explanation: "Address contains unusual zero patterns."
      });
    }

    // Check for known suspicious patterns
    const suspiciousPatterns = ["0x1234", "0xabcd", "0xfeed", "0xbeef"];
    if (anyKeywordInQuery(queryLower, suspiciousPatterns)) {
      return res.json({
        level: "Suspicious",
        explanation: "Address contains suspicious hexadecimal patterns."
      });
    }

    // Default case - no suspicious activity detected
    return res.json({
      level: "Normal",
      explanation: "No suspicious cipher usage detected."
    });

  } catch (error) {
    console.error('Error analyzing cipher:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to analyze cipher'
    });
  }
});

// Helper function to check if any keyword is in the query
function anyKeywordInQuery(query: string, keywords: string[]): boolean {
  return keywords.some(keyword => query.includes(keyword));
}

export default router;

