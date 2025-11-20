#!/bin/bash

# MockDEX Setup Script
# This script helps you set up and run the project quickly

echo "🚀 MockDEX Setup Script"
echo "======================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "🎨 Setting up environment..."

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local not found. Creating from template..."
    cat > .env.local << EOL
# AI Engine API URL
NEXT_PUBLIC_AI_ENGINE_URL=http://localhost:8000

# Solana Configuration
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC=https://api.devnet.solana.com
EOL
    echo "✅ Created .env.local"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Run the development server:"
echo "      npm run dev"
echo ""
echo "   2. Open your browser:"
echo "      http://localhost:3000"
echo ""
echo "   3. (Optional) Run the AI engine backend:"
echo "      cd ../backend"
echo "      pip install -r requirements.txt"
echo "      uvicorn ai_signal_engine:app --reload"
echo ""
echo "🚀 For deployment to Vercel:"
echo "   npm i -g vercel"
echo "   vercel"
echo ""
echo "📖 Read DEPLOYMENT.md for detailed deployment instructions"
echo ""
echo "Happy trading! 💹"
