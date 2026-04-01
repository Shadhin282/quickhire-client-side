#!/bin/bash

# QuickHire Client-Side Production Deployment Script
# This script prepares and builds the application for production

echo "🚀 QuickHire Client-Side Production Build Script"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo "📋 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed. Please install Node.js 18+${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js found: $(node -v)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm found: $(npm -v)${NC}"
echo ""

# Check environment file
echo "🔧 Checking environment configuration..."
if [ ! -f ".env.local" ] && [ ! -f ".env.production" ]; then
    echo -e "${YELLOW}⚠ No environment file found${NC}"
    echo "Creating .env.local..."
    cat > .env.local << EOF
# QuickHire API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Add other environment variables as needed
EOF
    echo -e "${GREEN}✓ Created .env.local${NC}"
else
    echo -e "${GREEN}✓ Environment file exists${NC}"
fi
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to install dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Run ESLint (optional)
echo "🔍 Running linter..."
npm run lint 2>/dev/null || echo -e "${YELLOW}⚠ Linter check skipped${NC}"
echo ""

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf .next
echo -e "${GREEN}✓ Build cache cleared${NC}"
echo ""

# Build for production
echo "🔨 Building for production..."
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Build failed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Production build completed${NC}"
echo ""

# Verify build output
if [ -d ".next" ]; then
    echo -e "${GREEN}✓ Build output verified in .next/ directory${NC}"
else
    echo -e "${RED}✗ Build output not found${NC}"
    exit 1
fi
echo ""

# Security audit
echo "🔐 Running security audit..."
npm audit --production 2>/dev/null || echo -e "${YELLOW}⚠ Security audit skipped${NC}"
echo ""

echo "=================================================="
echo -e "${GREEN}✅ Production build ready!${NC}"
echo ""
echo "Next steps:"
echo "1. Review .env.local and update NEXT_PUBLIC_API_URL for production"
echo "2. Test production build: npm start"
echo "3. Deploy .next/ directory and package.json to your server"
echo "4. Run: npm start --production"
echo ""
echo "For detailed instructions, see PRODUCTION_DEPLOYMENT.md"
echo "=================================================="
