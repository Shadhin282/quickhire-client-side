@echo off
REM QuickHire Client-Side Production Deployment Script (Windows)
REM This script prepares and builds the application for production

echo.
echo 🚀 QuickHire Client-Side Production Build Script
echo ==================================================
echo.

REM Check if Node.js is installed
echo 📋 Checking prerequisites...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Node.js is not installed. Please install Node.js 18+
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js found: %NODE_VERSION%

where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ npm is not installed
    exit /b 1
)
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✓ npm found: %NPM_VERSION%
echo.

REM Check environment file
echo 🔧 Checking environment configuration...
if not exist ".env.local" (
    if not exist ".env.production" (
        echo Creating .env.local...
        (
            echo # QuickHire API Configuration
            echo NEXT_PUBLIC_API_URL=http://localhost:3001/api
            echo.
            echo # Add other environment variables as needed
        ) > .env.local
        echo ✓ Created .env.local
    )
) else (
    echo ✓ Environment file exists
)
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Failed to install dependencies
    exit /b 1
)
echo ✓ Dependencies installed
echo.

REM Clean previous build
echo 🧹 Cleaning previous build...
if exist ".next" rmdir /s /q .next
echo ✓ Build cache cleared
echo.

REM Build for production
echo 🔨 Building for production...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Build failed
    exit /b 1
)
echo ✓ Production build completed
echo.

REM Verify build output
if exist ".next" (
    echo ✓ Build output verified in .next\ directory
) else (
    echo ✗ Build output not found
    exit /b 1
)
echo.

REM Security audit
echo 🔐 Running security audit...
call npm audit --production 2>nul || echo ⚠ Security audit skipped
echo.

echo ==================================================
echo ✅ Production build ready!
echo.
echo Next steps:
echo 1. Review .env.local and update NEXT_PUBLIC_API_URL for production
echo 2. Test production build: npm start
echo 3. Deploy .next\ directory and package.json to your server
echo 4. Run: npm start --production
echo.
echo For detailed instructions, see PRODUCTION_DEPLOYMENT.md
echo ==================================================
pause
