@echo off
echo Starting Zenith Cipher Sense Backend...
echo.

cd backend

echo Installing dependencies if needed...
call npm install

echo.
echo Starting the backend server...
echo The server will be available at http://localhost:3001
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

