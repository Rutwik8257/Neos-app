import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { InitialProfileScreen } from '../screens/auth/InitialProfileScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { NewPasswordScreen } from '../screens/auth/NewPasswordScreen';
import { UserInterestScreen } from '../screens/auth/UserInterestScreen';
import { WrongPasswordScreen } from '../screens/auth/WrongPasswordScreen';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="UserInterest" component={UserInterestScreen} />
      <Stack.Screen name="InitialProfile" component={InitialProfileScreen} />
      <Stack.Screen name="WrongPassword" component={WrongPasswordScreen} />
      <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);
