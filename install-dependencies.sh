#!/bin/bash

echo "📦 Installing dependencies for AI Company Creator MVP..."

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js first."
    exit 1
fi

# Install backend dependencies
echo "🔧 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "🎨 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo "✅ All dependencies installed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Configure your .env file with GROQ_API_KEY"
echo "2. Run ./start.sh to start all services"



