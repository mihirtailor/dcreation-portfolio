#!/bin/bash

# DCreation Portfolio - Development Setup Script
echo "🚀 Setting up DCreation Portfolio for development..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend && npm install && cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend && npm install && cd ..

echo ""
echo "🎉 Setup complete! "
echo ""
echo "To start development:"
echo "1. In terminal 1: npm run dev (starts backend server)"
echo "2. In terminal 2: cd frontend && npm start (starts Angular dev server)"
echo ""
echo "Alternative - from root directory:"
echo "1. In terminal 1: cd backend && npm run dev"
echo "2. In terminal 2: cd frontend && npm start"
echo ""
echo "URLs:"
echo "- Frontend: http://localhost:4200"
echo "- Backend API: http://localhost:3000"
echo ""
echo "To build for production:"
echo "npm run build"
echo ""
echo "Happy coding! 🎨"
