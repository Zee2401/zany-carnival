import React from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import { commonStyles, colors } from '../styles/theme';
import { PrimaryButton, SecondaryButton } from '../components/Button';

export const SettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { character, resetGame, saveGame } = useGameStore();

  const handleSaveGame = async () => {
    await saveGame();
    alert('Game saved successfully!');
  };

  const handleResetGame = () => {
    if (character) {
      Alert.alert(
        'Reset Game',
        'Are you sure you want to reset your progress? This cannot be undone!',
        [
          { text: 'Cancel', onPress: () => {} },
          {
            text: 'Reset',
            onPress: () => {
              resetGame();
              navigation.navigate('Home');
            },
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={commonStyles.safeContainer}>
      <ScrollView style={commonStyles.container}>
        <Text style={[commonStyles.title, { marginBottom: 16 }]}>
          ⚙️ Settings
        </Text>

        {/* Game Settings */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            Game
          </Text>
          <PrimaryButton title="Save Game" onPress={handleSaveGame} />
          <SecondaryButton title="Reset Game" onPress={handleResetGame} />
        </View>

        {/* Audio Settings */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            Audio
          </Text>
          <View style={styles.settingRow}>
            <Text style={commonStyles.text}>Master Volume</Text>
            <View
              style={{
                width: 40,
                height: 20,
                borderRadius: 10,
                backgroundColor: colors.accent,
              }}
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={commonStyles.text}>Effects Volume</Text>
            <View
              style={{
                width: 40,
                height: 20,
                borderRadius: 10,
                backgroundColor: colors.accent,
              }}
            />
          </View>
        </View>

        {/* Display Settings */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            Display
          </Text>
          <View style={styles.settingRow}>
            <Text style={commonStyles.text}>Dark Mode</Text>
            <View
              style={{
                width: 40,
                height: 20,
                borderRadius: 10,
                backgroundColor: colors.accent,
              }}
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={commonStyles.text}>Animations</Text>
            <View
              style={{
                width: 40,
                height: 20,
                borderRadius: 10,
                backgroundColor: colors.primary,
              }}
            />
          </View>
        </View>

        {/* About */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            About
          </Text>
          <Text style={commonStyles.text}>Music MMORPG v1.0.0</Text>
          <Text style={[commonStyles.textSecondary, { marginTop: 8 }]}>
            A rhythm-based MMORPG adventure game combining music and combat mechanics.
          </Text>
        </View>

        {/* Character Info */}
        {character && (
          <View style={commonStyles.section}>
            <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
              Current Character
            </Text>
            <View style={styles.characterInfo}>
              <Text style={commonStyles.text}>Name: {character.name}</Text>
              <Text style={commonStyles.text}>
                Class: {character.class.charAt(0).toUpperCase() + character.class.slice(1)}
              </Text>
              <Text style={commonStyles.text}>Level: {character.level}</Text>
              <Text style={commonStyles.text}>Health: {character.health}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  characterInfo: {
    padding: 12,
    backgroundColor: colors.background,
    borderRadius: 8,
  },
});
