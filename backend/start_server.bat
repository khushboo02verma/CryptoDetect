@echo off
echo Starting Zenith Cipher Sense - Cipher Watch API...
echo.
echo Make sure you have Python and FastAPI installed:
echo pip install fastapi uvicorn
echo.
echo Starting server on http://localhost:8000
echo Press Ctrl+C to stop the server
echo.
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pause

