#!/usr/bin/env python3
"""
Simple startup script for the FastAPI server
"""
import uvicorn

if __name__ == "__main__":
    print("🚀 Starting Zenith Cipher Sense - Cipher Watch API...")
    print("📊 Health check: http://localhost:8000/health")
    print("🔗 API base URL: http://localhost:8000")
    print("📝 Press Ctrl+C to stop the server")
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
