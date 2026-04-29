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
import { QuestCard } from '../components/QuestCard';
import { PrimaryButton } from '../components/Button';

export const QuestScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { character, quests, addQuestReward } = useGameStore();

  const activeQuests = quests.filter((q) => !q.completed);
  const completedQuests = quests.filter((q) => q.completed);

  if (!character) {
    return (
      <SafeAreaView style={commonStyles.safeContainer}>
        <View style={[commonStyles.container, { justifyContent: 'center' }]}>
          <Text style={commonStyles.text}>Create a character first!</Text>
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
        <Text style={[commonStyles.title, { marginBottom: 16 }]}>📜 Quests</Text>

        {/* Active Quests */}
        {activeQuests.length > 0 && (
          <View>
            <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
              Active Quests ({activeQuests.length})
            </Text>
            {activeQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onPress={() => {
                  if (quest.musicRequired) {
                    navigation.navigate('GamePlay');
                  }
                }}
              />
            ))}
          </View>
        )}

        {/* Completed Quests */}
        {completedQuests.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
              Completed ({completedQuests.length})
            </Text>
            {completedQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onClaimReward={
                  quest.completed ? () => addQuestReward(quest.id) : undefined
                }
              />
            ))}
          </View>
        )}

        {/* Empty State */}
        {quests.length === 0 && (
          <View style={[commonStyles.section, { alignItems: 'center' }]}>
            <Text style={commonStyles.text}>No quests available</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
