import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles, colors } from '../styles/theme';
import { Quest } from '../store/gameStore';

interface QuestCardProps {
  quest: Quest;
  onPress?: () => void;
  onClaimReward?: () => void;
}

export const QuestCard: React.FC<QuestCardProps> = ({
  quest,
  onPress,
  onClaimReward,
}) => {
  return (
    <TouchableOpacity
      style={[
        commonStyles.card,
        quest.completed && styles.completedCard,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={commonStyles.row}>
        <View style={{ flex: 1 }}>
          <Text style={[commonStyles.subtitle, styles.questName]}>
            {quest.name}
          </Text>
          <Text style={[commonStyles.text, styles.questDescription]}>
            {quest.description}
          </Text>
          {quest.musicRequired && (
            <Text style={[commonStyles.textSecondary, { marginTop: 4 }]}>
              🎵 {quest.musicRequired}
            </Text>
          )}
        </View>
        <View style={styles.rewardBadge}>
          <Text style={styles.rewardText}>{quest.reward}</Text>
          <Text style={styles.rewardLabel}>XP</Text>
        </View>
      </View>

      {quest.completed && !onClaimReward && (
        <View style={styles.completedBanner}>
          <Text style={styles.completedText}>✓ Completed</Text>
        </View>
      )}

      {onClaimReward && quest.completed && (
        <TouchableOpacity
          style={[commonStyles.button, styles.claimButton]}
          onPress={onClaimReward}
        >
          <Text style={commonStyles.buttonText}>Claim Reward</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  completedCard: {
    borderLeftColor: colors.success,
    opacity: 0.8,
  },
  questName: {
    marginBottom: 4,
  },
  questDescription: {
    fontSize: 12,
    color: colors.textSecondary,
      marginBottom: 0,
  },
  rewardBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rewardText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
  rewardLabel: {
    color: colors.text,
    fontSize: 10,
  },
  completedBanner: {
    marginTop: 8,
    paddingVertical: 4,
    backgroundColor: colors.success,
    borderRadius: 4,
    alignItems: 'center',
  },
  completedText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
  claimButton: {
    marginTop: 8,
    marginVertical: 0,
    backgroundColor: colors.success,
  },
});
