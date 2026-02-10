#!/bin/bash

# Exit on error
set -e

echo "🚀 Starting Production Build..."

# 1. Build Frontend
echo "📦 Building Frontend..."
cd frontend
npm install --include=dev
npm run build
cd ..

# 2. Install Backend Dependencies
echo "📦 Installing Backend Dependencies..."
cd backend
npm install
cd ..

echo "✅ Build Completed Successfully!"
