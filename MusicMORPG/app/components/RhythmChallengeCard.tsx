import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles, colors } from '../styles/theme';
import { RhythmChallenge } from '../hooks/useGameLogic';
import { calculateDifficultyMultiplier } from '../utils/helpers';

interface RhythmChallengeCardProps {
  challenge: RhythmChallenge;
  onPress: () => void;
  isActive?: boolean;
}

export const RhythmChallengeCard: React.FC<RhythmChallengeCardProps> = ({
  challenge,
  onPress,
  isActive = false,
}) => {
  const difficultyColors = {
    easy: colors.success,
    normal: colors.warning,
    hard: colors.accent,
    extreme: colors.error,
  };

  const difficultyLabels = {
    easy: 'Easy',
    normal: 'Normal',
    hard: 'Hard',
    extreme: 'Extreme',
  };

  const multiplier = calculateDifficultyMultiplier(challenge.difficulty);

  return (
    <TouchableOpacity
      style={[
        commonStyles.card,
        isActive && styles.activeCard,
        styles.card,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={commonStyles.row}>
        <View style={{ flex: 1 }}>
          <Text style={[commonStyles.subtitle, styles.name]}>
            🎵 {challenge.name}
          </Text>
          <View style={commonStyles.row}>
            <View style={[
              styles.difficultyBadge,
              { backgroundColor: difficultyColors[challenge.difficulty] },
            ]}>
              <Text style={styles.difficultyText}>
                {difficultyLabels[challenge.difficulty]}
              </Text>
            </View>
            <Text style={[commonStyles.textSecondary, { marginLeft: 12 }]}>
              {Math.floor(challenge.duration / 60)}:{(challenge.duration % 60).toString().padStart(2, '0')}
            </Text>
          </View>
        </View>
        <View style={styles.rewardBadge}>
          <Text style={styles.rewardText}>{challenge.baseReward}</Text>
          <Text style={styles.multiplierText}>x{multiplier.toFixed(1)}</Text>
        </View>
      </View>

      {isActive && (
        <View style={styles.activeBanner}>
          <Text style={styles.activeText}>▶ Starting Now</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderLeftColor: colors.accent,
  },
  activeCard: {
    backgroundColor: colors.primary,
    borderLeftColor: colors.accent,
    opacity: 1,
  },
  name: {
    marginBottom: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  difficultyText: {
    color: colors.background,
    fontSize: 10,
    fontWeight: '700',
  },
  rewardBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  rewardText: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
  },
  multiplierText: {
    color: colors.secondary,
    fontSize: 10,
    fontWeight: '600',
  },
  activeBanner: {
    marginTop: 8,
    paddingVertical: 4,
    backgroundColor: colors.accent,
    borderRadius: 4,
    alignItems: 'center',
  },
  activeText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
});
