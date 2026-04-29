import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import { useGameLogic } from '../hooks/useGameLogic';
import { commonStyles, colors } from '../styles/theme';
import { PrimaryButton } from '../components/Button';

const { width } = Dimensions.get('window');

const LANE_WIDTH = width / 4;
const NOTES_SPEED = 2; // pixels per frame

export const RhythmGameScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const { character, addExperience, addCoins } = useGameStore();
  const [isGameActive, setIsGameActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [gameComplete, setGameComplete] = useState(false);

  const {
    activeChallenge,
    registerHit,
    comboState,
    completeChallenges,
    resetCombo,
  } = useGameLogic();

  useEffect(() => {
    if (!activeChallenge) {
      navigation.goBack();
      return;
    }

    // Start the game
    setTimeRemaining(activeChallenge.duration);
    setIsGameActive(true);
    setScore(0);
    setCombo(0);
    setAccuracy(100);
    setGameComplete(false);
  }, [activeChallenge]);

  // Game timer
  useEffect(() => {
    if (!isGameActive || timeRemaining <= 0) {
      if (timeRemaining <= 0 && isGameActive) {
        endGame();
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isGameActive, timeRemaining]);

  const endGame = () => {
    if (activeChallenge && character) {
      const finalAccuracy = accuracy;
      const reward = completeChallenges(activeChallenge, finalAccuracy);

      setScore(reward);
      setGameComplete(true);
      setIsGameActive(false);

      // Update character stats
      addExperience(Math.round(reward * 0.75));
      addCoins(reward);
    }
  };

  const handleNoteHit = (accurate: boolean) => {
    registerHit(accurate);
    setCombo(comboState.current);

    if (accurate) {
      setScore((prev) => prev + 100 * (1 + comboState.current * 0.1));
      setAccuracy((prev) => Math.min(100, prev + 1));
    } else {
      setScore((prev) => Math.max(0, prev - 50));
      setAccuracy((prev) => Math.max(0, prev - 2));
    }
  };

  const handleRetry = () => {
    setIsGameActive(true);
    setTimeRemaining(activeChallenge?.duration || 30);
    setScore(0);
    setCombo(0);
    setAccuracy(100);
    setGameComplete(false);
    resetCombo();
  };

  if (!activeChallenge) {
    return (
      <SafeAreaView style={commonStyles.safeContainer}>
        <View style={[commonStyles.container, { justifyContent: 'center' }]}>
          <Text style={commonStyles.text}>No active challenge</Text>
          <PrimaryButton
            title="Go Back"
            onPress={() => navigation.goBack()}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={commonStyles.safeContainer}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[commonStyles.subtitle, { marginBottom: 4 }]}>
              {activeChallenge.name}
            </Text>
            <Text style={commonStyles.textSecondary}>
              Level {character?.level}
            </Text>
          </View>
          <View style={styles.stats}>
            <Text style={styles.stat}>⏱️ {timeRemaining}s</Text>
            <Text style={styles.stat}>🎯 {accuracy.toFixed(0)}%</Text>
          </View>
        </View>

        {/* Game Area */}
        <View style={styles.gameArea}>
          {/* Combo Counter */}
          <View style={styles.comboDisplay}>
            <Text style={styles.comboText}>{combo}</Text>
            <Text style={styles.comboLabel}>COMBO</Text>
          </View>

          {/* Lane Container */}
          <View style={styles.lanesContainer}>
            <TouchableOpacity
              style={[styles.lane, styles.lane1]}
              onPress={() => handleNoteHit(true)}
            >
              <Text style={styles.laneLabel}>1</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.lane, styles.lane2]}
              onPress={() => handleNoteHit(true)}
            >
              <Text style={styles.laneLabel}>2</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.lane, styles.lane3]}
              onPress={() => handleNoteHit(true)}
            >
              <Text style={styles.laneLabel}>3</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.lane, styles.lane4]}
              onPress={() => handleNoteHit(true)}
            >
              <Text style={styles.laneLabel}>4</Text>
            </TouchableOpacity>
          </View>

          {/* Hit Zone */}
          <View style={styles.hitZone} />
        </View>

        {/* Score Display */}
        <View style={styles.scoreBar}>
          <View style={{ flex: 1 }}>
            <Text style={commonStyles.textSecondary}>Score</Text>
            <Text style={styles.scoreText}>{Math.floor(score)}</Text>
          </View>
          <View style={{ flex: 1, alignItems: 'flex-end' }}>
            <Text style={commonStyles.textSecondary}>Max Combo</Text>
            <Text style={styles.scoreText}>{comboState.best}</Text>
          </View>
        </View>

        {/* Game Complete Modal */}
        {gameComplete && (
          <View style={styles.modal}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>🎵 Challenge Complete!</Text>
              <View style={styles.resultContainer}>
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>Final Score</Text>
                  <Text style={styles.resultValue}>{Math.floor(score)}</Text>
                </View>
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>Accuracy</Text>
                  <Text style={styles.resultValue}>{accuracy.toFixed(0)}%</Text>
                </View>
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>Best Combo</Text>
                  <Text style={styles.resultValue}>{comboState.best}</Text>
                </View>
              </View>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[commonStyles.button, { flex: 1, marginHorizontal: 4 }]}
                  onPress={handleRetry}
                >
                  <Text style={commonStyles.buttonText}>Retry</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    commonStyles.button,
                    commonStyles.buttonSecondary,
                    { flex: 1, marginHorizontal: 4 },
                  ]}
                  onPress={() => navigation.goBack()}
                >
                  <Text style={commonStyles.buttonText}>Continue</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  stats: {
    alignItems: 'flex-end',
  },
  stat: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  gameArea: {
    flex: 1,
    backgroundColor: colors.surface,
    position: 'relative',
    overflow: 'hidden',
  },
  comboDisplay: {
    position: 'absolute',
    top: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 10,
  },
  comboText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.accent,
  },
  comboLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  lanesContainer: {
    flex: 1,
    flexDirection: 'row',
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
  },
  lane: {
    flex: 1,
    borderRightWidth: 2,
    borderRightColor: colors.background,
    justifyContent: 'flex-end',
    paddingBottom: 40,
    alignItems: 'center',
  },
  lane1: {
    backgroundColor: 'rgba(255, 0, 110, 0.1)',
  },
  lane2: {
    backgroundColor: 'rgba(131, 56, 236, 0.1)',
  },
  lane3: {
    backgroundColor: 'rgba(251, 86, 7, 0.1)',
  },
  lane4: {
    backgroundColor: 'rgba(106, 219, 157, 0.1)',
  },
  laneLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },
  hitZone: {
    height: 40,
    backgroundColor: colors.primary,
    borderTopWidth: 2,
    borderTopColor: colors.accent,
    borderBottomWidth: 2,
    borderBottomColor: colors.accent,
  },
  scoreBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.surface,
    backgroundColor: colors.background,
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.accent,
    marginTop: 2,
  },
  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  modalContent: {
    width: width * 0.85,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 20,
  },
  resultContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },
  resultItem: {
    alignItems: 'center',
  },
  resultLabel: {
    color: colors.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  resultValue: {
    color: colors.accent,
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
  },
});
