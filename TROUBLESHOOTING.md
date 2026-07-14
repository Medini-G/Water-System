# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. CORS Errors

**Symptom**: Console shows "CORS policy" errors or "Access-Control-Allow-Origin" errors

**Solution**:
- Backend is now configured to accept requests from multiple ports (5173-5176)
- Make sure both frontend and backend are running
- Check that `.env` files exist in both frontend and backend folders

### 2. Backend Connection Failed

**Symptom**: "Backend error: 500" or connection refused errors

**Solution**:
```bash
# Restart the backend
cd backend
npm start
```

Check that backend is running on port 5000:
- Visit: http://localhost:5000
- Should see: `{"message":"Smart Water Analytics API is running"...}`

### 3. Frontend Not Loading

**Symptom**: Blank page or "Cannot GET /" error

**Solution**:
```bash
# Restart the frontend
cd frontend
npm run dev
```

Check that frontend is running on port 5174 (or similar)

### 4. Firebase Authentication Errors

**Symptom**: "Firebase not initialized" or auth errors

**Solution**:
- Check `frontend/src/firebase.js` has valid Firebase config
- Ensure Firebase project is set up correctly
- For demo purposes, you can bypass auth temporarily

### 5. Missing Icons or Components

**Symptom**: Icons not showing or component errors

**Solution**:
```bash
cd frontend
npm install lucide-react react-router-dom
```

### 6. Port Already in Use

**Symptom**: "Port 5000 is already in use" or "Port 5174 is already in use"

**Solution**:

For Backend (Windows):
```powershell
# Find process using port 5000
netstat -ano | findstr :5000
# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

For Frontend:
- Vite will automatically try the next available port (5175, 5176, etc.)
- Update the backend CORS if needed

### 7. Environment Variables Not Loading

**Symptom**: API calls going to wrong URL

**Solution**:

Backend `.env`:
```env
PORT=5000
FRONTEND_URL=http://localhost:5174
NODE_ENV=development
```

Frontend `.env`:
```env
VITE_API_URL=http://localhost:5000
```

**Important**: Restart both servers after changing `.env` files

### 8. Hot Module Replacement (HMR) Issues

**Symptom**: Changes not reflecting in browser

**Solution**:
- Hard refresh browser: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- Clear browser cache
- Restart Vite dev server

### 9. Build Errors

**Symptom**: npm start or npm run dev fails

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### 10. Database/Firebase Errors

**Symptom**: "Firebase Admin not initialized" in backend

**Solution**:
- Check `backend/src/config/firebaseAdmin.js`
- Ensure Firebase service account key is properly configured
- For demo purposes, the app works without real Firebase connection

## Quick Health Check

Run these commands to verify everything is working:

### Backend Health Check
```bash
cd backend
npm start
# Should see: "✓ Smart Water Analytics API running on port 5000"
```

Test backend API:
```bash
curl http://localhost:5000
# Should return JSON with "message": "Smart Water Analytics API is running"
```

### Frontend Health Check
```bash
cd frontend
npm run dev
# Should see: "Local: http://localhost:5174/"
```

Open browser to: http://localhost:5174

## Still Having Issues?

1. Check browser console (F12) for error messages
2. Check terminal output for both frontend and backend
3. Verify all dependencies are installed:
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```
4. Try clearing browser cache and cookies
5. Restart both servers

## Development Tips

- Keep both terminal windows open (one for backend, one for frontend)
- Watch for error messages in both terminals
- Use browser DevTools Network tab to debug API calls
- Check browser Console tab for JavaScript errors

## Contact

If issues persist, check:
- Node.js version: `node --version` (should be v16+)
- npm version: `npm --version` (should be v8+)
- All dependencies installed correctly
