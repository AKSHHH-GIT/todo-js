import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TasksScreen from './screens/TasksScreen';
import NotesScreen from './screens/NotesScreen';
import DiaryScreen from './screens/DiaryScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === 'Tasks') iconName = 'checkmark-circle';
              if (route.name === 'Notes') iconName = 'document-text';
              if (route.name === 'My Diary') iconName = 'book';

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#5B4AE6',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              height: 65,
              paddingBottom: 10,   // 🔥 moves tabs UP
              paddingTop: 5,
            },
            tabBarLabelStyle: {
              fontSize: 12,
            },
          })}
        >
          <Tab.Screen name="Tasks" component={TasksScreen} />
          <Tab.Screen name="Notes" component={NotesScreen} />
          <Tab.Screen name="My Diary" component={DiaryScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}
