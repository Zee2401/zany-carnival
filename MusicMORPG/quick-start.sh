#!/bin/bash

# Quick Start Script for Testing
# Easier to run in local environment

set -e

echo "🎵 Music MMORPG - Quick Start"
echo "============================="

# Check if in project directory
if [ ! -f "package.json" ]; then
    echo "Error: package.json not found. Run this from MusicMORPG directory."
    exit 1
fi

echo ""
echo "Installing dependencies..."
npm install

echo ""
echo "✓ Installation complete!"
echo ""
echo "Available commands:"
echo "  npm start              - Start development server"
echo "  npm run android        - Run on Android emulator"
echo "  npm run ios            - Run on iOS simulator"
echo "  npm run build:android  - Build APK locally"
echo ""
echo "Get started:"
echo "  npm start"
