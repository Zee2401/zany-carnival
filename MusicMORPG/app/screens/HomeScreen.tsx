import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import { commonStyles, colors } from '../styles/theme';
import { PrimaryButton, SecondaryButton } from '../components/Button';
import { CharacterCard } from '../components/CharacterCard';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { character, coins, level, loadGame } = useGameStore();

  useEffect(() => {
    loadGame();
  }, []);

  const handleNewGame = () => {
    navigation.navigate('CharacterCreation');
  };

  const handleStartGame = () => {
    navigation.navigate('GamePlay');
  };

  return (
    <SafeAreaView style={commonStyles.safeContainer}>
      <ScrollView style={commonStyles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🎵 Music MMORPG</Text>
          <Text style={styles.subtitle}>Rhythm Quest Adventure</Text>
        </View>

        {/* Character Section */}
        {character ? (
          <View>
            <CharacterCard character={character} />
            <View style={[commonStyles.section, styles.statsSection]}>
              <View style={commonStyles.row}>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Level</Text>
                  <Text style={styles.statValue}>{level}</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>Coins</Text>
                  <Text style={styles.statValue}>💰 {coins}</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>EXP</Text>
                  <Text style={styles.statValue}>
                    {character.experience % 1000}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View style={commonStyles.section}>
            <Text style={[commonStyles.text, { textAlign: 'center' }]}>
              Welcome, adventurer! Create your character to begin your musical journey.
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          {character ? (
            <>
              <PrimaryButton
                title="Resume Game"
                onPress={handleStartGame}
              />
              <SecondaryButton
                title="New Character"
                onPress={handleNewGame}
              />
            </>
          ) : (
            <PrimaryButton
              title="Create Character"
              onPress={handleNewGame}
            />
          )}
        </View>

        {/* Info Section */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.subtitle}>How to Play</Text>
          <Text style={styles.infoText}>
            🎵 Complete rhythm challenges to gain experience
          </Text>
          <Text style={styles.infoText}>
            ⚔️ Defeat enemies with beautiful music
          </Text>
          <Text style={styles.infoText}>
            📈 Level up and unlock new abilities
          </Text>
          <Text style={styles.infoText}>
            🗺️ Explore different worlds and dungeons
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginVertical: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  statsSection: {
    padding: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.background,
    marginHorizontal: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.accent,
  },
  buttonContainer: {
    marginVertical: 16,
  },
  infoText: {
    fontSize: 12,
    color: colors.text,
    marginVertical: 6,
    paddingLeft: 12,
  },
});
