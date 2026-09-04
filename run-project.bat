@echo off
echo =======================================================
echo 🚀 Starting SkillBridge AI Platform (SIH26044)
echo =======================================================

echo [1/2] Launching Backend API Server on Port 5000...
start cmd /k "cd backend && node src/server.js"

echo [2/2] Launching Frontend Web Server on Port 5173...
start cmd /k "cd frontend && npx vite --host"

echo =======================================================
echo ✅ Both servers launched!
echo 🌐 Frontend App: http://localhost:5173
echo 📡 Backend API:  http://localhost:5000/api/health
echo =======================================================
