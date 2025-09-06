from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any
import uvicorn

app = FastAPI(
    title="Zenith Cipher Sense API",
    description="Crypto Crime Detection Dashboard - Cipher Watch Backend",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8081", "http://localhost:8082", "http://localhost:8083"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class AnalyzeRequest(BaseModel):
    query: str

class AnalyzeResponse(BaseModel):
    level: str
    explanation: str

# Health check endpoint
@app.get("/health")
async def health_check():
    return {
        "status": "OK",
        "service": "Zenith Cipher Sense - Cipher Watch API",
        "version": "1.0.0"
    }

# Cipher analysis endpoint
@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_cipher(request: AnalyzeRequest):
    """
    Analyze a wallet address or transaction hash for suspicious cipher usage.
    
    Detection rules:
    - If string contains "mixer", "privacy", or "anon" → High Risk
    - If string starts with "0xdead" → Suspicious
    - Otherwise → Normal
    """
    query = request.query.lower().strip()
    
    # Check for mixer/privacy/anonymizing services
    if any(keyword in query for keyword in ["mixer", "privacy", "anon"]):
        return AnalyzeResponse(
            level="High Risk",
            explanation="Address linked to mixers or anonymizing services."
        )
    
    # Check for unusual transaction patterns
    if query.startswith("0xdead"):
        return AnalyzeResponse(
            level="Suspicious",
            explanation="Unusual transaction pattern detected."
        )
    
    # Additional detection rules for more realistic analysis
    if any(keyword in query for keyword in ["tornado", "coinjoin", "wasabi", "samourai"]):
        return AnalyzeResponse(
            level="High Risk",
            explanation="Address associated with privacy-focused cryptocurrency services."
        )
    
    if any(keyword in query for keyword in ["burn", "destroy", "null"]):
        return AnalyzeResponse(
            level="Suspicious",
            explanation="Transaction involves burning or destroying tokens."
        )
    
    if query.startswith("0x000000") or query.endswith("000000"):
        return AnalyzeResponse(
            level="Suspicious",
            explanation="Address contains unusual zero patterns."
        )
    
    # Check for known suspicious patterns
    suspicious_patterns = ["0x1234", "0xabcd", "0xfeed", "0xbeef"]
    if any(pattern in query for pattern in suspicious_patterns):
        return AnalyzeResponse(
            level="Suspicious",
            explanation="Address contains suspicious hexadecimal patterns."
        )
    
    # Default case - no suspicious activity detected
    return AnalyzeResponse(
        level="Normal",
        explanation="No suspicious cipher usage detected."
    )

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Zenith Cipher Sense - Cipher Watch API",
        "version": "1.0.0",
        "endpoints": {
            "health": "/health",
            "analyze": "/analyze"
        },
        "description": "Advanced cipher analysis for crypto crime detection"
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )

