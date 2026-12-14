# ==============================================================================
# HANGO - Khoi dong dong bo 3 dich vu (C# ASP.NET Core + Python FastAPI + Web)
# Cach chay: .\start-all-services.ps1
# ==============================================================================

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  HANGO - KHOI DONG HE THONG MICROSERVICES (3 SERVICES)" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# 1. C# ASP.NET Core Web API (Cong 5080 - ket noi SQL Server HangoDatasetDB)
$DotnetDir = Join-Path $RootDir "backend\Hango.Api"
Write-Host "[1/3] Dang mo C# ASP.NET Core Web API (http://127.0.0.1:5080/swagger)..." -ForegroundColor Green
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$DotnetDir'; Write-Host '=== HANGO C# ASP.NET Core Web API (:5080) ===' -ForegroundColor Green; dotnet run --no-launch-profile"
)

# 2. Python FastAPI AI Microservice (Cong 8000 - ket noi Google Gemini API)
$FastApiDir = Join-Path $RootDir "backend\hango-ai-fastapi"
$VenvPython = Join-Path $FastApiDir ".venv\Scripts\python.exe"
if (-not (Test-Path $VenvPython)) {
    Write-Host "      Khong thay .venv, dang tao moi va cai dat requirements..." -ForegroundColor Yellow
    py -m venv (Join-Path $FastApiDir ".venv")
    & $VenvPython -m pip install --prefer-binary -r (Join-Path $FastApiDir "requirements.txt")
}
Write-Host "[2/3] Dang mo Python FastAPI AI Service (http://127.0.0.1:8000/docs)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$FastApiDir'; Write-Host '=== HANGO Python FastAPI AI Service (:8000) ===' -ForegroundColor Magenta; & '$VenvPython' -m uvicorn main:app --host 127.0.0.1 --port 8000"
)

# 3. Frontend Web App (Next.js - Cong 3000)
Write-Host "[3/3] Dang mo Web App HANGO (http://localhost:3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$RootDir'; Write-Host '=== HANGO Web Application (:3000) ===' -ForegroundColor Yellow; npm run dev"
)

Write-Host ""
Write-Host "Da khoi dong xong 3 cua so dich vu!" -ForegroundColor Cyan
Write-Host "  - Web HANGO (HTML/CSS/JS + Next.js) : http://localhost:3000"
Write-Host "  - C# ASP.NET Core Web API (Swagger) : http://127.0.0.1:5080/swagger"
Write-Host "  - Python FastAPI AI (Swagger Docs)  : http://127.0.0.1:8000/docs"
Write-Host ""
