Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "🚀 Starting SkillBridge AI Platform (SIH26044)" -ForegroundColor Green
Write-Host "=======================================================" -ForegroundColor Cyan

Set-Location "$PSScriptRoot"

Write-Host "[1/2] Starting Backend API Server..." -ForegroundColor Yellow
Start-Process cmd -ArgumentList "/k cd backend && node src/server.js"

Write-Host "[2/2] Starting Frontend Web Server..." -ForegroundColor Yellow
Start-Process cmd -ArgumentList "/k cd frontend && npx vite --host"

Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "✅ Both servers launched!" -ForegroundColor Green
Write-Host "🌐 Frontend App: http://localhost:5173" -ForegroundColor White
Write-Host "📡 Backend API:  http://localhost:5000/api/health" -ForegroundColor White
Write-Host "=======================================================" -ForegroundColor Cyan
