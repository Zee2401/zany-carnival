import { useCallback, useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';

export interface RhythmChallenge {
  id: string;
  name: string;
  difficulty: 'easy' | 'normal' | 'hard' | 'extreme';
  duration: number; // in seconds
  baseReward: number;
}

export interface ComboState {
  current: number;
  best: number;
  accuracy: number;
}

export const useGameLogic = () => {
  const [comboState, setComboState] = useState<ComboState>({
    current: 0,
    best: 0,
    accuracy: 0,
  });

  const [activeChallenge, setActiveChallenge] = useState<RhythmChallenge | null>(
    null
  );

  const { character, addExperience, addCoins } = useGameStore();

  const rhythmChallenges: RhythmChallenge[] = [
    {
      id: 'intro',
      name: 'Training Grounds',
      difficulty: 'easy',
      duration: 30,
      baseReward: 50,
    },
    {
      id: 'forest',
      name: 'Enchanted Forest',
      difficulty: 'normal',
      duration: 60,
      baseReward: 150,
    },
    {
      id: 'castle',
      name: 'Dark Castle',
      difficulty: 'hard',
      duration: 90,
      baseReward: 300,
    },
    {
      id: 'otherworld',
      name: 'Otherworld',
      difficulty: 'extreme',
      duration: 120,
      baseReward: 500,
    },
  ];

  const getChallengeByDifficulty = useCallback(
    (difficulty: RhythmChallenge['difficulty']) => {
      return rhythmChallenges.find((c) => c.difficulty === difficulty);
    },
    []
  );

  const registerHit = useCallback((accurate: boolean) => {
    setComboState((prev) => {
      const newCombo = accurate ? prev.current + 1 : 0;
      const bestCombo = newCombo > prev.best ? newCombo : prev.best;

      return {
        current: newCombo,
        best: bestCombo,
        accuracy: accurate ? prev.accuracy + 1 : prev.accuracy,
      };
    });
  }, []);

  const calculateReward = useCallback(
    (challenge: RhythmChallenge, finalAccuracy: number) => {
      let reward = challenge.baseReward;

      // Accuracy bonus (0-100%)
      const accuracyBonus = (finalAccuracy / 100) * challenge.baseReward * 0.5;

      // Difficulty multiplier
      const difficultyMultipliers = {
        easy: 1,
        normal: 1.5,
        hard: 2.5,
        extreme: 4,
      };

      const difficultyMultiplier = difficultyMultipliers[challenge.difficulty];

      // Character level bonus
      const levelBonus = character ? character.level * 5 : 0;

      const totalReward = Math.round(
        (reward + accuracyBonus) * difficultyMultiplier + levelBonus
      );

      return totalReward;
    },
    [character]
  );

  const completeChallenges = useCallback(
    (challenge: RhythmChallenge, finalAccuracy: number) => {
      const reward = calculateReward(challenge, finalAccuracy);
      addExperience(Math.round(reward * 0.75));
      addCoins(reward);

      setComboState({ current: 0, best: 0, accuracy: 0 });

      return reward;
    },
    [calculateReward, addExperience, addCoins]
  );

  const resetCombo = useCallback(() => {
    setComboState({
      current: 0,
      best: comboState.best,
      accuracy: 0,
    });
  }, [comboState.best]);

  return {
    comboState,
    activeChallenge,
    setActiveChallenge,
    rhythmChallenges,
    registerHit,
    resetCombo,
    completeChallenges,
    calculateReward,
    getChallengeByDifficulty,
  };
};
