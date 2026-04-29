import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Character {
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

export interface Quest {
  id: string;
  name: string;
  description: string;
  reward: number;
  completed: boolean;
  musicRequired?: string;
}

export interface GameState {
  character: Character | null;
  quests: Quest[];
  inventory: string[];
  coins: number;
  level: number;
  
  // Actions
  createCharacter: (name: string, characterClass: Character['class']) => void;
  updateCharacter: (character: Character) => void;
  addExperience: (amount: number) => void;
  addCoins: (amount: number) => void;
  completeQuest: (questId: string) => void;
  addQuestReward: (questId: string) => void;
  saveGame: () => Promise<void>;
  loadGame: () => Promise<void>;
  resetGame: () => void;
}

const initialCharacter = (name: string, characterClass: Character['class']): Character => ({
  id: Math.random().toString(36).substr(2, 9),
  name,
  level: 1,
  experience: 0,
  health: 100,
  maxHealth: 100,
  mana: 50,
  maxMana: 50,
  class: characterClass,
  stats: {
    strength: 10,
    intelligence: 10,
    dexterity: 10,
    endurance: 10,
  },
  equipment: [],
});

const initialQuests: Quest[] = [
  {
    id: '1',
    name: 'The First Quest',
    description: 'Complete your first rhythm challenge',
    reward: 100,
    completed: false,
  },
  {
    id: '2',
    name: 'Rhythm Master',
    description: 'Achieve a perfect combo in a song',
    reward: 250,
    completed: false,
    musicRequired: 'epic_battle',
  },
  {
    id: '3',
    name: 'Dungeon Explorer',
    description: 'Explore all available dungeons',
    reward: 500,
    completed: false,
  },
];

export const useGameStore = create<GameState>((set, get) => ({
  character: null,
  quests: initialQuests,
  inventory: [],
  coins: 0,
  level: 1,

  createCharacter: (name, characterClass) => {
    const character = initialCharacter(name, characterClass);
    set({ character, coins: 100 });
  },

  updateCharacter: (character) => {
    set({ character });
  },

  addExperience: (amount) => {
    const state = get();
    if (!state.character) return;

    const updatedChar = { ...state.character };
    updatedChar.experience += amount;

    const expPerLevel = 1000;
    while (updatedChar.experience >= expPerLevel) {
      updatedChar.level += 1;
      updatedChar.experience -= expPerLevel;
      updatedChar.maxHealth += 20;
      updatedChar.maxMana += 10;
      updatedChar.health = updatedChar.maxHealth;
      updatedChar.mana = updatedChar.maxMana;
    }

    set({ character: updatedChar, level: updatedChar.level });
  },

  addCoins: (amount) => {
    set((state) => ({ coins: state.coins + amount }));
  },

  completeQuest: (questId) => {
    set((state) => ({
      quests: state.quests.map((quest) =>
        quest.id === questId ? { ...quest, completed: true } : quest
      ),
    }));
  },

  addQuestReward: (questId) => {
    const quest = get().quests.find((q) => q.id === questId);
    if (quest) {
      get().addCoins(quest.reward);
      get().addExperience(quest.reward / 2);
      get().completeQuest(questId);
    }
  },

  saveGame: async () => {
    const state = get();
    try {
      await AsyncStorage.setItem('gameState', JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save game:', error);
    }
  },

  loadGame: async () => {
    try {
      const savedState = await AsyncStorage.getItem('gameState');
      if (savedState) {
        const state = JSON.parse(savedState);
        set(state);
      }
    } catch (error) {
      console.error('Failed to load game:', error);
    }
  },

  resetGame: () => {
    set({
      character: null,
      quests: initialQuests,
      inventory: [],
      coins: 0,
      level: 1,
    });
  },
}));
