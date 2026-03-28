#!/bin/bash

# Macro Pulse - Full-Stack Development Server Launcher
# This script sets up and starts both the backend and frontend servers

set -e

echo "🚀 Starting Macro Pulse Dashboard..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Navigate to project root
cd "$(dirname "$0")"

# Check if node_modules exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
    echo ""
fi

# Check if backend node_modules exist
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
    echo ""
fi

# Check backend environment
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Creating backend/.env file..."
    echo "PORT=5000" > backend/.env
    echo "NODE_ENV=development" >> backend/.env
    echo "ANTHROPIC_API_KEY=your_key_here" >> backend/.env
    echo ""
    echo "⚠️  Note: Please add your Anthropic API key to backend/.env"
    echo ""
fi

echo "🎯 Starting development servers..."
echo ""
echo "Frontend will be available at: http://localhost:3000"
echo "Backend API will be available at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both servers using concurrently
npm run dev
