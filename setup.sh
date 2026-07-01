#!/bin/bash
set -e
echo "🤖 KISH WhatsApp Bot - Setup"
echo "============================"
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js..."
    if command -v pkg &> /dev/null; then
        pkg update -y
        pkg install -y nodejs-lts
    fi
fi
echo "✅ Node.js: $(node -v)"
echo "✅ npm: $(npm -v)"
echo "📦 Installing dependencies..."
npm install
echo "📁 Creating directories..."
mkdir -p logs sessions
echo "🎉 Setup complete!"
echo "🚀 Start bot: npm start"
