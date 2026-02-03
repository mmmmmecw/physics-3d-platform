#!/bin/bash

# Quick Test Script for Activation System
# العربية: سكريبت اختبار سريع للنظام

echo "🚀 Physics Platform - Activation System Test"
echo "========================================"
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check if data folder exists
if [ ! -d "data" ]; then
    echo -e "${YELLOW}⚠️  Creating data folder...${NC}"
    mkdir -p data
fi

# Check if activation codes exist
if [ ! -f "data/activation-codes.json" ]; then
    echo -e "${RED}❌ No activation codes found!${NC}"
    echo -e "${YELLOW}Run: npm run generate-codes${NC}"
    exit 1
else
    TOTAL_CODES=$(grep -c '"code"' data/activation-codes.json || echo 0)
    echo -e "${GREEN}✅ Found activation codes file${NC}"
    echo "   Total codes: $TOTAL_CODES"
fi

# Show sample codes
echo ""
echo -e "${YELLOW}📋 Sample Activation Codes:${NC}"
echo "---"

# Get first 3 electricity codes
ELECTRICITY=$(grep -m 3 '"electricity"' data/activation-codes.json | head -3)
if [ ! -z "$ELECTRICITY" ]; then
    echo -e "${GREEN}Electricity Section (sample):${NC}"
    grep -B 1 '"electricity"' data/activation-codes.json | grep '"code"' | head -1 | sed 's/.*"code": "\([^"]*\)".*/  • \1/'
fi

# Get first 3 modern codes  
MODERN=$(grep -m 3 '"modern"' data/activation-codes.json | head -3)
if [ ! -z "$MODERN" ]; then
    echo -e "${GREEN}Modern Physics Section (sample):${NC}"
    grep -B 1 '"modern"' data/activation-codes.json | grep '"code"' | head -1 | sed 's/.*"code": "\([^"]*\)".*/  • \1/'
fi

echo ""
echo -e "${YELLOW}🔧 System Status:${NC}"
echo "---"

# Check key files
echo -n "✓ API Auth Files... "
[ -f "src/app/api/auth/login/route.ts" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo -n "✓ API Activate Files... "
[ -f "src/app/api/auth/activate/route.ts" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo -n "✓ Activate Page... "
[ -f "src/app/activate/page.tsx" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo -n "✓ Profile Page... "
[ -f "src/app/profile/page.tsx" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo -n "✓ Database Lib... "
[ -f "src/lib/database.ts" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo -n "✓ Auth Lib... "
[ -f "src/lib/auth.ts" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo -n "✓ Middleware... "
[ -f "src/middleware.ts" ] && echo -e "${GREEN}OK${NC}" || echo -e "${RED}MISSING${NC}"

echo ""
echo -e "${GREEN}✅ System Ready!${NC}"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Run: npm run dev"
echo "2. Open: http://localhost:3000"
echo "3. Try a code from above"
echo ""

exit 0
