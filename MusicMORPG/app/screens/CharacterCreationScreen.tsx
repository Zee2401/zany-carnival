import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useGameStore, Character } from '../store/gameStore';
import { commonStyles, colors } from '../styles/theme';
import { PrimaryButton } from '../components/Button';
import { getClassIcon, getClassColor } from '../utils/helpers';

const CHARACTER_CLASSES: Character['class'][] = ['warrior', 'mage', 'archer', 'dancer'];

const CLASS_DESCRIPTIONS: Record<Character['class'], string> = {
  warrior: 'Strong and powerful. High health and strength.',
  mage: 'Magical abilities. High intelligence and mana.',
  archer: 'Quick and precise. High dexterity and agility.',
  dancer: 'Rhythmic and graceful. Perfect for music-based combat.',
};

export const CharacterCreationScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const [characterName, setCharacterName] = useState('');
  const [selectedClass, setSelectedClass] = useState<Character['class']>('dancer');
  const { createCharacter } = useGameStore();

  const handleCreateCharacter = () => {
    if (characterName.trim()) {
      createCharacter(characterName, selectedClass);
      navigation.navigate('GamePlay');
    }
  };

  return (
    <SafeAreaView style={commonStyles.safeContainer}>
      <ScrollView style={commonStyles.container}>
        <View style={styles.header}>
          <Text style={[commonStyles.title, { marginBottom: 8 }]}>
            Create Your Character
          </Text>
          <Text style={commonStyles.text}>
            Choose your name and class to begin your adventure
          </Text>
        </View>

        {/* Name Input */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            Character Name
          </Text>
          <TouchableOpacity
            style={styles.nameInput}
            onPress={() => {}}
          >
            <Text style={styles.nameInputText}>
              {characterName || 'Enter your name...'}
            </Text>
          </TouchableOpacity>
          <View style={styles.nameButtonContainer}>
            {['Hero', 'Musician', 'Dancer', 'Rhythm Knight'].map((name) => (
              <TouchableOpacity
                key={name}
                style={[
                  styles.nameQuickButton,
                  characterName === name && styles.nameQuickButtonActive,
                ]}
                onPress={() => setCharacterName(name)}
              >
                <Text
                  style={[
                    styles.nameQuickButtonText,
                    characterName === name && styles.nameQuickButtonTextActive,
                  ]}
                >
                  {name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Class Selection */}
        <View style={commonStyles.section}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
            Select Your Class
          </Text>
          {CHARACTER_CLASSES.map((charClass) => (
            <TouchableOpacity
              key={charClass}
              style={[
                styles.classCard,
                selectedClass === charClass && styles.classCardActive,
              ]}
              onPress={() => setSelectedClass(charClass)}
            >
              <View style={styles.classIconContainer}>
                <Text style={styles.classIcon}>{getClassIcon(charClass)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.className}>
                  {charClass.charAt(0).toUpperCase() + charClass.slice(1)}
                </Text>
                <Text style={styles.classDescription}>
                  {CLASS_DESCRIPTIONS[charClass]}
                </Text>
              </View>
              {selectedClass === charClass && (
                <View style={styles.selectedBadge}>
                  <Text style={styles.selectedBadgeText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Preview */}
        {characterName && (
          <View style={commonStyles.section}>
            <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
              Preview
            </Text>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.previewIcon}>
                {getClassIcon(selectedClass)}
              </Text>
              <Text style={styles.previewName}>{characterName}</Text>
              <Text style={[commonStyles.textSecondary, { marginBottom: 4 }]}>
                {selectedClass.charAt(0).toUpperCase() + selectedClass.slice(1)}
              </Text>
            </View>
          </View>
        )}

        {/* Create Button */}
        <View style={{ marginVertical: 16 }}>
          <PrimaryButton
            title="Create Character"
            onPress={handleCreateCharacter}
            disabled={!characterName.trim()}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    marginVertical: 16,
  },
  nameInput: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  nameInputText: {
    color: colors.text,
    fontSize: 16,
  },
  nameButtonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  nameQuickButton: {
    width: '48%',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.secondary,
    marginBottom: 8,
    alignItems: 'center',
  },
  nameQuickButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.accent,
  },
  nameQuickButtonText: {
    color: colors.text,
    fontSize: 12,
  },
  nameQuickButtonTextActive: {
    fontWeight: '600',
  },
  classCard: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: colors.background,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  classCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  classIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  classIcon: {
    fontSize: 28,
  },
  className: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  classDescription: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  selectedBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedBadgeText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
  previewIcon: {
    fontSize: 64,
    marginVertical: 12,
  },
  previewName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
});
