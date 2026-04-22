#!/bin/bash

# E-BILAN Setup Script
# This script helps to automate the initial setup

set -e

echo "🚀 E-BILAN by AFRIQUADIS - Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if Yarn is installed
if ! command -v yarn &> /dev/null; then
    echo "⚠️  Yarn is not installed. Installing Yarn..."
    npm install -g yarn
fi

echo "✅ Yarn version: $(yarn --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
yarn install

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo ""
echo "1. Configure Firebase:"
echo "   - Go to https://console.firebase.google.com"
echo "   - Create a new project called 'E-BILAN'"
echo "   - Create Web & Service Account credentials"
echo ""
echo "2. Create environment files:"
echo "   - Copy frontend/.env.example to frontend/.env.local"
echo "   - Copy backend/.env.example to backend/.env"
echo "   - Fill in your Firebase credentials"
echo ""
echo "3. Start development servers:"
echo "   Terminal 1: cd frontend && yarn dev"
echo "   Terminal 2: cd backend && yarn dev"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📚 For detailed setup instructions, see:"
echo "   - QUICKSTART.md (5-minute setup)"
echo "   - docs/SETUP.md (complete guide)"
echo ""
