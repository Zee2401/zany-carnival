# Music MMORPG - Complete Setup Guide

A music-themed MMORPG built with React Native, Expo, and EAS Build. Combine rhythm-based gameplay with RPG progression.

## 📁 Project Structure

```
MusicMORPG/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── CharacterCard.tsx
│   │   ├── QuestCard.tsx
│   │   └── RhythmChallengeCard.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useGameLogic.ts
│   │   └── useAudio.ts
│   ├── navigation/         # Navigation setup
│   │   └── RootNavigator.tsx
│   ├── screens/            # Game screens
│   │   ├── HomeScreen.tsx
│   │   ├── CharacterCreationScreen.tsx
│   │   ├── GamePlayScreen.tsx
│   │   ├── QuestScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── RhythmGameScreen.tsx
│   ├── store/              # State management (Zustand)
│   │   └── gameStore.ts
│   ├── styles/             # Theme and styling
│   │   └── theme.ts
│   └── utils/              # Helper functions
│       └── helpers.ts
├── assets/                 # Images, fonts, audio
├── App.tsx                 # Main app entry point
├── app.json               # Expo configuration
├── eas.json               # EAS Build configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd MusicMORPG
npm install
```

### 2. Run Locally

**Development with Expo Go:**
```bash
npx expo start
# Scan QR code with your phone
```

**Android Emulator:**
```bash
npx expo start --android
```

**iOS Simulator:**
```bash
npx expo start --ios
```

### 3. Build APK for Android

**Local build:**
```bash
npm run build:android
```

**Cloud build (via EAS):**
```bash
npm run build:android:cloud
```

**Signed APK for distribution:**
```bash
npm run build:android:signed
```

## 🎮 Game Features

### Character System
- **4 Character Classes**: Warrior, Mage, Archer, Dancer
- **Level Progression**: Gain experience and level up
- **Character Stats**: Strength, Intelligence, Dexterity, Endurance
- **Health & Mana System**: Combat-based stats

### Rhythm Challenges
- 4 difficulty levels: Easy, Normal, Hard, Extreme
- Rhythm-based gameplay with combo system
- Scoring based on accuracy and difficulty
- Rewards scale with performance

### Quest System
- Track active and completed quests
- Music-themed quests
- Reward system with experience and coins
- Quest progression tracking

### Game Progression
- Experience points for level ups
- Coin collection and management
- Inventory system (prepared)
- Equipment system (prepared)

## 🔧 Configuration

### EAS Build Setup

```bash
eas build:configure
# Choose:
# - Android platform
# - Generic Android project
```

### Environment Variables

Create `.env` if needed:
```
# .env
EXPO_PUBLIC_API_URL=your_api_url
```

## 📦 Dependencies

### Core
- `react-native` - Mobile framework
- `expo` - Development platform
- `@react-navigation/native` - Navigation

### State Management
- `zustand` - Lightweight state management
- `@react-native-async-storage/async-storage` - Local storage

### Audio
- `expo-av` - Audio/Video handling

### UI
- `react-native-screens` - Native navigation
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture handling

### Utilities
- `lodash` - JavaScript utilities

## 🎵 Audio System

The app includes audio track management through the `useAudio` hook:
- Load and play music tracks
- Control volume and playback
- Track duration and current position

Available tracks:
- Epic Battle Theme
- Forest Walk
- Boss Fight
- Victory Theme
- Boss Defeated

## 💾 Data Persistence

Game state is saved locally using AsyncStorage:
- Character data
- Quest progress
- Inventory
- Settings

Automatic save on game state changes.

## 🛠️ Development

### TypeScript
Project uses TypeScript for type safety. Update types in component files as needed.

### Code Structure
- Components are functional components with hooks
- Custom hooks for game logic and audio
- Zustand for global state
- Theme colors defined centrally

### Adding New Features

1. **New Screen**: Create in `app/screens/`
2. **New Component**: Create in `app/components/`
3. **New Hook**: Create in `app/hooks/`
4. **Update Navigation**: Edit `app/navigation/RootNavigator.tsx`

## 🐛 Troubleshooting

### Build Issues

**npm install fails:**
```bash
npm cache clean --force
npm install
```

**EAS login required:**
```bash
eas login
```

**Build fails locally:**
Try cloud build (without --local flag):
```bash
npm run build:android:cloud
```

### Runtime Issues

**Port already in use:**
```bash
npx expo start -c
# or use a different port
npx expo start --port 8081
```

**Module not found:**
```bash
rm -rf node_modules
npm install
```

## 📱 Testing on Device

### Android

1. Build and install:
```bash
npm run build:android
# Download APK
adb install path/to/app.apk
```

2. Or use Expo Go:
```bash
npx expo start
# Scan QR code with Expo Go app
```

### iOS

```bash
npx expo start --ios
```

## 🌐 Web Support

Test on web:
```bash
npx expo start --web
```

## 📊 Game Balance

Adjust game mechanics in:

- `app/store/gameStore.ts` - XP requirements, rewards
- `app/hooks/useGameLogic.ts` - Difficulty multipliers, calculations
- `app/screens/GamePlayScreen.tsx` - Challenge parameters

## 🎨 Theming

Global theme in `app/styles/theme.ts`:
- Primary color: #ff006e
- Secondary color: #8338ec
- Accent color: #fb5607
- Background: #1a1a2e
- Surface: #16213e

## 📝 License

This project is available for use and modification.

## 🤝 Contributing

Feel free to modify and extend the game!

## 📚 Resources

- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand](https://github.com/pmndrs/zustand)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [React Native](https://reactnative.dev/)

---

**Happy gaming! 🎵🎮**
