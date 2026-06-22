import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CustomerQuickEntryScreen from '../screens/CustomerQuickEntryScreen';
import CustomerChitScreen from '../screens/CustomerChitScreen';
import CustomerRegistrationScreen from '../screens/CustomerRegistrationScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { isLoggedIn } = useAuth();

  console.log('AppNavigator - Available Screens:', {
    Dashboard: DashboardScreen,
    CustomerQuickEntry: CustomerQuickEntryScreen,
    CustomerChit: CustomerChitScreen,
    CustomerRegistration: CustomerRegistrationScreen,
  });

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: 'transparent' }
      }}
    >
      {isLoggedIn ? (
        <>
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="CustomerQuickEntry" component={CustomerQuickEntryScreen} />
          <Stack.Screen name="CustomerChit" component={CustomerChitScreen} />
          <Stack.Screen name="CustomerRegistration" component={CustomerRegistrationScreen} />
        </>
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;