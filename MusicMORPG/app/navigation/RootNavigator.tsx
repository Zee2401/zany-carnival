import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import { HomeScreen } from './screens/HomeScreen';
import { GamePlayScreen } from './screens/GamePlayScreen';
import { QuestScreen } from './screens/QuestScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { CharacterCreationScreen } from './screens/CharacterCreationScreen';
import { RhythmGameScreen } from './screens/RhythmGameScreen';

import { colors } from './styles/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const screenOptions = {
  headerStyle: {
    backgroundColor: colors.surface,
    borderBottomColor: colors.secondary,
    borderBottomWidth: 1,
  },
  headerTintColor: colors.primary,
  headerTitleStyle: {
    fontWeight: 'bold',
    color: colors.text,
  },
};

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Music MMORPG', headerShown: false }}
      />
      <Stack.Screen
        name="CharacterCreation"
        component={CharacterCreationScreen}
        options={{ title: 'Create Character' }}
      />
      <Stack.Screen
        name="GamePlay"
        component={GamePlayScreen}
        options={{ title: 'Game' }}
      />
      <Stack.Screen
        name="RhythmGame"
        component={RhythmGameScreen}
        options={{ title: 'Rhythm Challenge', headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const QuestStack = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="QuestList"
        component={QuestScreen}
        options={{ title: 'Quests', headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const SettingsStack = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="SettingsList"
        component={SettingsScreen}
        options={{ title: 'Settings', headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            let icon = '🏠';
            if (route.name === 'HomeStack') icon = '🏠';
            else if (route.name === 'QuestStack') icon = '📜';
            else if (route.name === 'SettingsStack') icon = '⚙️';

            return (
              <Text
                style={{
                  fontSize: 20,
                  color: focused ? colors.primary : colors.textSecondary,
                }}
              >
                {icon}
              </Text>
            );
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.secondary,
            borderTopWidth: 1,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            marginTop: -4,
          },
          headerShown: false,
        })}
      >
        <Tab.Screen
          name="HomeStack"
          component={HomeStack}
          options={{ title: 'Home' }}
        />
        <Tab.Screen
          name="QuestStack"
          component={QuestStack}
          options={{ title: 'Quests' }}
        />
        <Tab.Screen
          name="SettingsStack"
          component={SettingsStack}
          options={{ title: 'Settings' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
