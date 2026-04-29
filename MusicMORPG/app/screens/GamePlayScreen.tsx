import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import { useGameLogic } from '../hooks/useGameLogic';
import { commonStyles, colors } from '../styles/theme';
import { RhythmChallengeCard } from '../components/RhythmChallengeCard';
import { PrimaryButton } from '../components/Button';

export const GamePlayScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const { character, addExperience, addCoins, saveGame } = useGameStore();
  const { rhythmChallenges, activeChallenge, setActiveChallenge } =
    useGameLogic();

  useEffect(() => {
    saveGame();
  }, [character]);

  const handleChallengeStart = (challengeId: string) => {
    const challenge = rhythmChallenges.find((c) => c.id === challengeId);
    if (challenge) {
      setActiveChallenge(challenge);
      navigation.navigate('RhythmGame');
    }
  };

  if (!character) {
    return (
      <SafeAreaView style={commonStyles.safeContainer}>
        <View style={[commonStyles.container, { justifyContent: 'center' }]}>
          <Text style={[commonStyles.text, { textAlign: 'center' }]}>
            Create a character first!
          </Text>
          <PrimaryButton
            title="Create Character"
            onPress={() => navigation.navigate('CharacterCreation')}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={commonStyles.safeContainer}>
      <ScrollView style={commonStyles.container}>
        {/* Header with character level progress */}
        <View style={[commonStyles.section, styles.headerSection]}>
          <View style={commonStyles.row}>
            <View>
              <Text style={commonStyles.subtitle}>{character.name}</Text>
              <Text style={commonStyles.textSecondary}>
                Level {character.level}
              </Text>
            </View>
            <View style={styles.coinDisplay}>
              <Text style={styles.coinText}>💰 {character.stats.strength}</Text>
              <Text style={styles.coinText}>🔮 {character.stats.intelligence}</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${((character.experience % 1000) / 1000) * 100}%`,
                },
              ]}
            />
          </View>
          <Text style={[commonStyles.textSecondary, { marginTop: 8 }]}>
            EXP: {character.experience % 1000} / 1000
          </Text>
        </View>

        {/* Health and Mana */}
        <View style={commonStyles.section}>
          <View style={styles.statRow}>
            <Text style={commonStyles.text}>
              ❤️ Health: {character.health} / {character.maxHealth}
            </Text>
            <View style={styles.healthBar}>
              <View
                style={[
                  styles.healthBarFill,
                  {
                    width: `${(character.health / character.maxHealth) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>
          <View style={styles.statRow}>
            <Text style={commonStyles.text}>
              💎 Mana: {character.mana} / {character.maxMana}
            </Text>
            <View style={styles.manaBar}>
              <View
                style={[
                  styles.manaBarFill,
                  {
                    width: `${(character.mana / character.maxMana) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Rhythm Challenges */}
        <View style={[commonStyles.section, { marginVertical: 12 }]}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            🎵 Rhythm Challenges
          </Text>
          {rhythmChallenges.map((challenge) => (
            <RhythmChallengeCard
              key={challenge.id}
              challenge={challenge}
              isActive={activeChallenge?.id === challenge.id}
              onPress={() => handleChallengeStart(challenge.id)}
            />
          ))}
        </View>

        {/* Quick Stats */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            Stats
          </Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Strength</Text>
              <Text style={styles.statValue}>{character.stats.strength}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Intelligence</Text>
              <Text style={styles.statValue}>{character.stats.intelligence}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Dexterity</Text>
              <Text style={styles.statValue}>{character.stats.dexterity}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Endurance</Text>
              <Text style={styles.statValue}>{character.stats.endurance}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerSection: {
    marginBottom: 12,
  },
  coinDisplay: {
    alignItems: 'flex-end',
  },
  coinText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.background,
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.secondary,
  },
  statRow: {
    marginVertical: 8,
  },
  healthBar: {
    height: 6,
    backgroundColor: colors.background,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 4,
  },
  healthBarFill: {
    height: '100%',
    backgroundColor: colors.error,
  },
  manaBar: {
    height: 6,
    backgroundColor: colors.background,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 4,
  },
  manaBarFill: {
    height: '100%',
    backgroundColor: colors.secondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    padding: 12,
    backgroundColor: colors.background,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  statLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.accent,
  },
});
