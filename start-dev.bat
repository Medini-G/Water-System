@echo off
echo ========================================
echo Smart Water Analytics - Development
echo ========================================
echo.
echo Starting Backend Server...
start cmd /k "cd backend && npm start"
timeout /t 3 /nobreak > nul
echo.
echo Starting Frontend Server...
start cmd /k "cd frontend && npm run dev"
echo.
echo ========================================
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5174
echo ========================================
echo.
echo Press any key to exit this window...
pause > nul
