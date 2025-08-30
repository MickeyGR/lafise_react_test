import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import TransferScreen from '../screens/TransferScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import SuccessScreen from '../screens/SuccessScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerBackTitle: '',
          headerTintColor: '#000',
          headerShadowVisible: false,
          headerTitleAlign: 'center',
          headerBackImage: () => (
            <Ionicons
              name="chevron-back"
              size={24}
              color="black"
              style={{ marginLeft: 10 }}
            />
          ),
        }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Transfer" component={TransferScreen} options={{ title: 'Transferir dinero' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Confirma tu envío' }} />
        <Stack.Screen name="Success" component={SuccessScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;