import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailScreen';
import { RootStackParamList } from './types';

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Movie Explorer' ,headerShown:false}} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Movie Details',headerShown:false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
