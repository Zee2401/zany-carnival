export const calculateLevelProgress = (
  experience: number,
  expPerLevel: number = 1000
): number => {
  return (experience % expPerLevel) / expPerLevel;
};

export const formatTime = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const getClassColor = (characterClass: string): string => {
  const classColors = {
    warrior: '#ff6b6b',
    mage: '#4c6ef5',
    archer: '#69db7c',
    dancer: '#ff922b',
  };
  return classColors[characterClass as keyof typeof classColors] || '#ffffff';
};

export const getClassIcon = (characterClass: string): string => {
  const icons = {
    warrior: '⚔️',
    mage: '🔮',
    archer: '🏹',
    dancer: '💃',
  };
  return icons[characterClass as keyof typeof icons] || '👤';
};

export const calculateDifficultyMultiplier = (
  difficulty: 'easy' | 'normal' | 'hard' | 'extreme'
): number => {
  const multipliers = {
    easy: 1,
    normal: 1.5,
    hard: 2.5,
    extreme: 4,
  };
  return multipliers[difficulty];
};

export const getRewardByAccuracy = (
  baseReward: number,
  accuracy: number
): number => {
  const bonus = (accuracy / 100) * baseReward * 0.5;
  return Math.round(baseReward + bonus);
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};
