#!/bin/bash

# Music MMORPG Termux Setup Script
# Run this in Termux to set up the complete game

set -e

echo "🎵 Music MMORPG - Complete Setup Script"
echo "========================================"

# Step 1: Update system
echo ""
echo "STEP 1: Updating system packages..."
apt update -y
apt upgrade -y
apt install -y nodejs npm git

# Verify installations
echo "Verifying installations:"
echo "Node.js version:"
node --version
echo "npm version:"
npm --version
echo "Git version:"
git --version

# Step 2: Create project directory
echo ""
echo "STEP 2: Setting up project directory..."
cd ~
rm -rf MusicMORPG 2>/dev/null || true
cp -r /workspaces/codespaces-blank/MusicMORPG ~/MusicMORPG
cd ~/MusicMORPG

# Step 3: Install dependencies
echo ""
echo "STEP 3: Installing project dependencies..."
npm install

# Step 4: Install global tools
echo ""
echo "STEP 4: Installing global tools..."
npm install -g eas-cli

# Step 5: Login to EAS (optional)
echo ""
echo "STEP 5: EAS CLI Setup"
echo "You can now run: eas login"
echo "Then configure with: eas build:configure"

# Step 6: Verify setup
echo ""
echo "STEP 6: Verifying setup..."
echo "✓ Project structure created"
echo "✓ Dependencies installed"
echo "✓ EAS CLI installed"

echo ""
echo "========================================"
echo "✓ Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Navigate to project:"
echo "   cd ~/MusicMORPG"
echo ""
echo "2. Start development server:"
echo "   npm start"
echo ""
echo "3. Build APK for Android:"
echo "   npm run build:android"
echo ""
echo "4. Or configure EAS and build to cloud:"
echo "   eas login"
echo "   eas build:configure"
echo "   npm run build:android:cloud"
echo ""
echo "Happy gaming! 🎮"
