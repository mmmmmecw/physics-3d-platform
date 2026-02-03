#!/bin/bash

# Physics 3D Platform Setup Script
# This script helps you get started with the project

echo "🚀 Physics 3D Platform Setup"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please download it from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Start development server: npm run dev"
echo "2. Open browser: http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Project overview"
echo "   - SETUP_GUIDE_AR.md - Arabic setup guide"
echo "   - BUILD_SUMMARY.txt - Project summary"
echo ""
echo "Happy learning! 🎓"
