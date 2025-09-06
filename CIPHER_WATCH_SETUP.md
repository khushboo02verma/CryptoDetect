# Cipher Watch Setup Guide

## 🚀 Quick Start (Recommended)

The Cipher Watch feature is now working with **mock data** (no backend required). You can test it immediately:

1. **Start the Frontend**:
   ```bash
   npm run dev
   ```

2. **Access Cipher Watch**:
   - Go to `http://localhost:8084/cipher-watch`
   - Or click "Cipher Watch" in the navigation

3. **Test with Sample Data**:
   - `0xdead1234` → Suspicious
   - `mixer_address` → High Risk
   - `0x1234567890abcdef` → Normal

## 🔧 Backend Setup (Optional)

If you want to use the real backend API:

### Option 1: Express Backend (Recommended)
```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start Frontend
npm run dev
```

### Option 2: Simple Backend Server
```bash
# Terminal 1: Start Simple Backend
cd backend
node simple-server.cjs

# Terminal 2: Start Frontend
npm run dev
```

### Option 3: FastAPI Backend
```bash
# Terminal 1: Start FastAPI
cd backend
pip install fastapi uvicorn
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Terminal 2: Start Frontend
npm run dev
```

## 🎯 Features

### Detection Rules
- **High Risk**: Mixer, privacy, anon, tornado, coinjoin, wasabi, samourai
- **Suspicious**: 0xdead, burn, destroy, null, unusual zero patterns, suspicious hex patterns
- **Normal**: Clean addresses with no suspicious activity

### Test Examples
| Input | Result | Explanation |
|-------|--------|-------------|
| `0xdead1234` | Suspicious | Unusual transaction pattern detected |
| `mixer_address` | High Risk | Address linked to mixers or anonymizing services |
| `privacy_wallet` | High Risk | Address linked to mixers or anonymizing services |
| `0x1234567890abcdef` | Normal | No suspicious cipher usage detected |
| `burn_address` | Suspicious | Transaction involves burning or destroying tokens |

## 🛠️ Troubleshooting

### "Failed to fetch" Error
This means the backend isn't running. Solutions:

1. **Use Mock Data** (Current Setup): The frontend now works without a backend
2. **Start Backend**: Use one of the backend options above
3. **Check Ports**: Make sure port 3001 (Express) or 8000 (FastAPI) is available

### Backend Won't Start
1. **Check Dependencies**: Run `npm install` in the backend directory
2. **Check Port**: Make sure port 3001 isn't used by another service
3. **Use Simple Server**: Try `node simple-server.cjs`

### Frontend Issues
1. **Check URL**: Make sure you're using the correct localhost port (8084, 8083, etc.)
2. **Clear Cache**: Hard refresh the browser (Ctrl+F5)
3. **Check Console**: Open browser dev tools for error messages

## 📁 Files Created

### Frontend
- `src/components/CipherWatch.tsx` - Main Cipher Watch page
- `src/App.tsx` - Added route for Cipher Watch
- `src/components/Navigation.tsx` - Added navigation link

### Backend (Optional)
- `backend/main.py` - FastAPI server
- `backend/simple-server.cjs` - Simple Node.js server
- `backend/src/routes/cipher.ts` - Express cipher route
- `start-backend.bat` - Windows batch file to start backend

## 🎨 Design Features

- **Matching Theme**: Follows your existing cyberpunk design
- **Glass Morphism**: Consistent with other pages
- **Color Coding**: Green (Normal), Yellow (Suspicious), Red (High Risk)
- **Responsive**: Works on all screen sizes
- **Loading States**: Smooth user experience

## 🔄 Switching Between Mock and Real API

To switch from mock data to real API:

1. **In CipherWatch.tsx**, replace the `analyzeQuery` function with:
```typescript
const analyzeQuery = async () => {
  // ... validation code ...
  
  try {
    const response = await fetch("http://localhost:3001/api/cipher/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: query.trim() }),
    });
    
    const data: AnalysisResult = await response.json();
    setResult(data);
  } catch (err) {
    setError("Cannot connect to backend server");
  } finally {
    setLoading(false);
  }
};
```

2. **Start the backend** using one of the options above

## ✅ Current Status

- ✅ Frontend working with mock data
- ✅ All detection rules implemented
- ✅ Beautiful UI matching your theme
- ✅ Navigation integrated
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design

The Cipher Watch feature is **fully functional** and ready to use!

