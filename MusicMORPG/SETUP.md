# Music MMORPG - Installation & Setup Guide

## Quick Installation via Termux

### Prerequisites
- Termux terminal app
- Internet connection
- ~500MB free storage

### Installation Steps

**1. Copy Project Files**
```bash
# Copy the project to your home directory
cp -r /workspaces/codespaces-blank/MusicMORPG ~/MusicMORPG
cd ~/MusicMORPG
```

**2. Auto Setup (Recommended)**
```bash
bash setup.sh
```

This script will:
✓ Update system packages
✓ Install Node.js and npm
✓ Install all project dependencies
✓ Install EAS CLI globally
✓ Set up project structure

**3. Manual Setup (Alternative)**
```bash
# Update system
apt update && apt upgrade -y
apt install -y nodejs npm git

# Install dependencies
npm install
npm install -g eas-cli
```

## Running the App

### Development Mode
```bash
npm start
# Scan QR code with Expo Go app on your Android phone
```

### Build for Android
```bash
# Local build (requires more resources)
npm run build:android

# Cloud build (recommended for Termux)
eas login
eas build:configure
npm run build:android:cloud
```

## What's in the Project

### Complete Game Features
- **4 Character Classes** with unique stats
- **RPG Progression System** with levels and experience
- **Rhythm-Based Challenges** with 4 difficulty levels
- **Quest Management** system
- **Local Data Persistence** using AsyncStorage
- **Audio System** ready for integration
- **Full UI** with navigation

### Project Structure
```
MusicMORPG/
├── app/
│   ├── screens/          # 6 game screens
│   ├── components/       # 4 reusable components
│   ├── hooks/            # 2 custom hooks
│   ├── store/            # Zustand state management
│   ├── styles/           # Theme and styling
│   └── utils/            # Helper functions
├── App.tsx               # Main entry point
├── package.json          # All dependencies
├── app.json              # Expo config
├── eas.json              # Build config
└── README.md             # Full documentation
```

## Configuration

### EAS Build Setup
```bash
eas build:configure
# Select:
# - Android when prompted
# - Generic Android project
```

### Environment Setup (.env)
Create `.env` file in MusicMORPG directory:
```
# Optional: API configuration
EXPO_PUBLIC_API_URL=https://your-api.com
```

## Detailed Build Options

### Option 1: Expo Go (Fastest)
No build needed - test directly on device:
```bash
npm start
# Scan QR code with Expo Go app
```

### Option 2: Local Build
Build APK on your device:
```bash
npm run build:android
# Output: MusicMORPG-*.apk
adb install path/to/app.apk
```

### Option 3: EAS Cloud Build (Recommended)
Build in cloud (faster, more reliable):
```bash
eas login
eas build:configure
npm run build:android:cloud
# Download APK from Expo dashboard
```

### Option 4: Signed Release Build
For Google Play Store:
```bash
npm run build:android:signed
# eas submit --platform android
```

## Game Features to Explore

### Home Screen
- Character creation
- Game statistics
- Quick stats overview

### Character Creation
- Choose from 4 classes
- Custom character name
- Class descriptions and abilities

### Gameplay
- Complete rhythm challenges
- Earn XP and coins
- Track progress with combo system
- Real-time scoring

### Quest System
- Track daily quests
- Earn rewards
- Quest progression
- Music-based objectives

### Settings
- Save/Load game
- Audio controls
- Display preferences
- Character information

## Troubleshooting

### Installation Issues

**npm install fails:**
```bash
npm cache clean --force
npm install
```

**Node.js not installed:**
```bash
apt install -y nodejs npm
node --version
npm --version
```

### Build Issues

**EAS authentication:**
```bash
eas login
eas whoami
```

**Clear build cache:**
```bash
eas build:clean
eas build --platform android --local
```

**Out of storage:**
- Delete node_modules: `rm -rf node_modules`
- Clear npm cache: `npm cache clean --force`
- Reinstall: `npm install`

### Runtime Issues

**Port in use:**
```bash
expo start -c
# or specify port
expo start --port 8081
```

**Module errors:**
```bash
# Clear everything
rm -rf node_modules
rm -rf .expo
npm cache clean --force
npm install
```

## Performance Tips

1. **Use EAS Cloud Build** - More reliable than local
2. **Test on Emulator First** - Before deploying to device
3. **Monitor Storage** - Keep ~500MB free
4. **Clear Cache Regularly** - `npm cache clean --force`

## Next Steps

1. ✅ Complete installation
2. ✅ Run development server
3. ✅ Test in Expo Go
4. ✅ Build APK for distribution
5. ✅ Deploy to Android device
6. ✅ Customize and extend!

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [EAS Build Guide](https://docs.expo.dev/build/introduction/)
- [Termux Setup](https://wiki.termux.com/)

## Support

If you encounter issues:

1. Check the console output for error messages
2. Try clearing cache: `npm cache clean --force`
3. Reinstall dependencies: `rm -rf node_modules && npm install`
4. Check Expo documentation for specific errors

## License

This is a complete, ready-to-use game project. Modify and distribute freely!

---

**Ready to start? Run the setup script and begin your musical adventure! 🎵🎮**
