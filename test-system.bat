@echo off
REM Quick Test Script for Activation System (Windows)
REM العربية: سكريبت اختبار سريع للنظام

echo.
echo ========================================
echo Physics Platform - Activation System Test
echo ========================================
echo.

REM Check if data folder exists
if not exist "data" (
    echo Creating data folder...
    mkdir data
)

REM Check if activation codes exist
if not exist "data\activation-codes.json" (
    echo ERROR: No activation codes found!
    echo Run: npm run generate-codes
    exit /b 1
) else (
    echo [OK] Found activation codes file
)

echo.
echo ========================================
echo System Status:
echo ========================================
echo.

REM Check key files
echo Checking files...
if exist "src\app\api\auth\login\route.ts" (
    echo [OK] API Auth Files
) else (
    echo [MISSING] API Auth Files
)

if exist "src\app\api\auth\activate\route.ts" (
    echo [OK] API Activate Files
) else (
    echo [MISSING] API Activate Files
)

if exist "src\app\activate\page.tsx" (
    echo [OK] Activate Page
) else (
    echo [MISSING] Activate Page
)

if exist "src\app\profile\page.tsx" (
    echo [OK] Profile Page
) else (
    echo [MISSING] Profile Page
)

if exist "src\lib\database.ts" (
    echo [OK] Database Lib
) else (
    echo [MISSING] Database Lib
)

if exist "src\lib\auth.ts" (
    echo [OK] Auth Lib
) else (
    echo [MISSING] Auth Lib
)

if exist "src\middleware.ts" (
    echo [OK] Middleware
) else (
    echo [MISSING] Middleware
)

echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Run: npm run dev
echo 2. Open: http://localhost:3000
echo 3. Try a code from data/activation-codes.json
echo.

pause
