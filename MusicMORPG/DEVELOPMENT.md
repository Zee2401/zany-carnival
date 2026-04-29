# ☘️ Music MMORPG - Development Guide

## Architecture Overview

### State Management (Zustand)
The game uses Zustand for lightweight state management in `app/store/gameStore.ts`.

**Store Structure:**
```typescript
- character: Character | null
- quests: Quest[]
- inventory: string[]
- coins: number
- level: number

Actions:
- createCharacter()
- updateCharacter()
- addExperience()
- addCoins()
- completeQuest()
- saveGame() / loadGame()
- resetGame()
```

### Custom Hooks

#### useGameLogic
Manages gameplay mechanics:
- Combo tracking
- Challenge management
- Reward calculation
- Hit registration

#### useAudio
Handles audio playback:
- Load and play tracks
- Volume control
- Playback position
- Available music tracks

### Navigation Structure

```
RootNavigator (TabNavigator)
├── HomeStack
│   ├── Home
│   ├── CharacterCreation
│   ├── GamePlay
│   └── RhythmGame
├── QuestStack
│   └── QuestList
└── SettingsStack
    └── SettingsList
```

## Game Balance Parameters

Edit these values to adjust game difficulty and progression:

### In `app/store/gameStore.ts`
```typescript
// XP per level
const expPerLevel = 1000;

// Character stats scaling
character.maxHealth += 20;      // per level
character.maxMana += 10;        // per level
```

### In `app/hooks/useGameLogic.ts`
```typescript
// Difficulty multipliers
const difficultyMultipliers = {
  easy: 1,
  normal: 1.5,
  hard: 2.5,
  extreme: 4,
};

// Accuracy bonus
accuracyBonus = (finalAccuracy / 100) * challenge.baseReward * 0.5;

// Level bonus
levelBonus = character.level * 5;
```

## Adding Features

### Add New Screen
1. Create file in `app/screens/NewScreen.tsx`
2. Import in `app/navigation/RootNavigator.tsx`
3. Add route to Stack or Tab navigator

Example:
```typescript
// app/screens/ProfileScreen.tsx
export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { character } = useGameStore();
  
  return (
    <SafeAreaView style={commonStyles.safeContainer}>
      <ScrollView style={commonStyles.container}>
        <Text style={commonStyles.title}>Profile</Text>
        {/* Content */}
      </ScrollView>
    </SafeAreaView>
  );
};
```

### Add New Component
1. Create file in `app/components/NewComponent.tsx`
2. Export component
3. Import and use in screens

Example:
```typescript
// app/components/HealthBar.tsx
interface HealthBarProps {
  current: number;
  max: number;
}

export const HealthBar: React.FC<HealthBarProps> = ({ current, max }) => {
  return (
    <View style={commonStyles.statBar}>
      <View
        style={[
          commonStyles.statBarFill,
          { width: `${(current / max) * 100}%` },
        ]}
      />
    </View>
  );
};
```

### Add New Game Mechanic
1. Create hook in `app/hooks/useMechanic.ts`
2. Use in relevant screens
3. Update game store if needed

Example:
```typescript
// app/hooks/useBattle.ts
export const useBattle = () => {
  const [isActive, setIsActive] = useState(false);
  const [enemy, setEnemy] = useState(null);
  
  const startBattle = (enemyId: string) => {
    // Battle logic
  };
  
  return { isActive, enemy, startBattle };
};
```

## Styling System

### Color Palette
```typescript
// app/styles/theme.ts
colors = {
  primary: '#ff006e',      // Magenta
  secondary: '#8338ec',    // Purple
  accent: '#fb5607',       // Orange
  background: '#1a1a2e',   // Dark navy
  surface: '#16213e',      // Darker navy
  success: '#06ffa5',      // Green
  warning: '#ffbe0b',      // Yellow
  error: '#ff006e',        // Red
  text: '#ffffff',         // White
  textSecondary: '#b0b0b0',// Gray
}
```

### Common Styles
Use `commonStyles` from `app/styles/theme.ts`:
- `container` - Main layout
- `section` - Content blocks
- `title`, `subtitle` - Text styles
- `button` - Button styles
- `card` - Card layouts
- `statBar` - Progress bars

## Data Flow

### Game Progression
```
Character Creation
    ↓
Complete Challenges
    ↓
Earn XP/Coins
    ↓
Level Up
    ↓
Unlock New Challenges
    ↓
Complete Quests
    ↓
Save Progress
```

### Challenge Flow
```
Select Challenge
    ↓
Start Rhythm Game
    ↓
Hit Notes (Register Combo)
    ↓
Challenge Complete
    ↓
Calculate Score
    ↓
Grant Rewards
    ↓
Save to Store
```

## TypeScript Interfaces

### Character
```typescript
interface Character {
  id: string;
  name: string;
  level: number;
  experience: number;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  class: 'warrior' | 'mage' | 'archer' | 'dancer';
  stats: {
    strength: number;
    intelligence: number;
    dexterity: number;
    endurance: number;
  };
  equipment: string[];
}
```

### Quest
```typescript
interface Quest {
  id: string;
  name: string;
  description: string;
  reward: number;
  completed: boolean;
  musicRequired?: string;
}
```

### RhythmChallenge
```typescript
interface RhythmChallenge {
  id: string;
  name: string;
  difficulty: 'easy' | 'normal' | 'hard' | 'extreme';
  duration: number;
  baseReward: number;
}
```

## Performance Tips

1. **Use React.memo** for expensive components
2. **Optimize re-renders** with useCallback
3. **Lazy load screens** with React.lazy
4. **Profile with React DevTools**

## Testing

### Manual Testing Checklist
- [ ] Create character with each class
- [ ] Complete each challenge difficulty
- [ ] Verify XP gain
- [ ] Check quest completion
- [ ] Test save/load
- [ ] Try settings
- [ ] Audio playback

### Console Debugging
Enable in development:
```typescript
useEffect(() => {
  console.log('Character updated:', character);
}, [character]);
```

## Deployment Checklist

- [ ] Bump version in package.json
- [ ] Update README.md
- [ ] Test all features
- [ ] Configure EAS
- [ ] Build signed APK
- [ ] Test on real device
- [ ] Submit to Play Store (optional)

## Useful Commands

```bash
# Development
npm start                    # Start dev server
npm run android              # Android emulator
npm run ios                  # iOS simulator

# Building
npm run build:android        # Local build
npm run build:android:cloud  # EAS cloud build
npm run build:android:signed # Signed for store

# Maintenance
npm cache clean --force      # Clear npm cache
rm -rf node_modules          # Remove dependencies
npm install                  # Reinstall dependencies

# EAS
eas login                     # Login to Expo
eas build:configure         # Configure build
eas submit --platform android # Submit to store
```

## Troubleshooting Development

### Hot Reload Not Working
```bash
npm start -c
```

### Module Not Found
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Port Already in Use
```bash
npx expo start --port 8081
```

### Metro Bundler Error
```bash
npx expo start --clear
```

## Resources for Further Development

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zustand Guide](https://github.com/pmndrs/zustand)
- [React Navigation](https://reactnavigation.org/docs/getting-started)

---

Happy developing! 🚀
