import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { commonStyles, colors } from '../styles/theme';
import { getClassIcon, getClassColor } from '../utils/helpers';
import { Character } from '../store/gameStore';

interface CharacterCardProps {
  character: Character;
  showStats?: boolean;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
  character,
  showStats = true,
}) => {
  const classColor = getClassColor(character.class);
  const classIcon = getClassIcon(character.class);

  return (
    <View style={[commonStyles.card, styles.card]}>
      <View style={commonStyles.row}>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginRight: 8 }}>{classIcon}</Text>
            <View>
              <Text style={[commonStyles.title, styles.name]}>
                {character.name}
              </Text>
              <Text style={[commonStyles.textSecondary, styles.class]}>
                {character.class.charAt(0).toUpperCase() + character.class.slice(1)}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>{character.level}</Text>
        </View>
      </View>

      {showStats && (
        <View style={styles.statsContainer}>
          <StatBar label="Health" current={character.health} max={character.maxHealth} />
          <StatBar label="Mana" current={character.mana} max={character.maxMana} color="#4c6ef5" />
        </View>
      )}
    </View>
  );
};

interface StatBarProps {
  label: string;
  current: number;
  max: number;
  color?: string;
}

export const StatBar: React.FC<StatBarProps> = ({
  label,
  current,
  max,
  color = colors.success,
}) => {
  const percentage = (current / max) * 100;

  return (
    <View style={styles.statBarContainer}>
      <Text style={[commonStyles.text, { width: 60 }]}>{label}</Text>
      <View style={[commonStyles.statBar, { flex: 1, marginHorizontal: 8 }]}>
        <View
          style={[
            commonStyles.statBarFill,
            { width: `${percentage}%`, backgroundColor: color },
          ]}
        />
      </View>
      <Text style={[commonStyles.textSecondary, { width: 50, textAlign: 'right' }]}>
        {current}/{max}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderLeftColor: colors.secondary,
  },
  name: {
    fontSize: 16,
    marginBottom: 0,
  },
  class: {
    fontSize: 12,
    marginTop: 0,
  },
  levelBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.accent,
  },
  levelText: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  statsContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  statBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
});
