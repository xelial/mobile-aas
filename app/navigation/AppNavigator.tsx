
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Auth Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Student Screens
import StudentHomeScreen from '../screens/StudentHomeScreen';
import BookingScreen from '../screens/BookingScreen';
import PendingScreen from '../screens/PendingScreen';
import CompletedScreen from '../screens/CompletedScreen';

// Counselor Screens
import CounselorHomeScreen from '../screens/CounselorHomeScreen';
import CounselorDashboardScreen from '../screens/CounselorDashboardScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const StudentTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'StudentHome') iconName = 'home';
          else if (route.name === 'Booking') iconName = 'calendar';
          else if (route.name === 'Pending') iconName = 'time';
          else if (route.name === 'Completed') iconName = 'checkmark-circle';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4a6fa5',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen 
        name="StudentHome" 
        component={StudentHomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen 
        name="Booking" 
        component={BookingScreen}
        options={{ title: 'Booking' }}
      />
      <Tab.Screen 
        name="Pending" 
        component={PendingScreen}
        options={{ title: 'Pending' }}
      />
      <Tab.Screen 
        name="Completed" 
        component={CompletedScreen}
        options={{ title: 'Completed' }}
      />
    </Tab.Navigator>
  );
};

const CounselorTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'CounselorHome') iconName = 'home';
          else if (route.name === 'Dashboard') iconName = 'stats-chart';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4a6fa5',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen 
        name="CounselorHome" 
        component={CounselorHomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen 
        name="Dashboard" 
        component={CounselorDashboardScreen}
        options={{ title: 'Dashboard' }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen}
          options={{ title: 'Admin Registration' }}
        />
        <Stack.Screen 
          name="StudentTabs" 
          component={StudentTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="CounselorTabs" 
          component={CounselorTabs}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;