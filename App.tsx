/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import List from './src/screens/List';
import AddNew from './src/screens/AddNew';
import Update from './src/screens/Update';

const Stack = createNativeStackNavigator();

const App = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  return (
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{headerShown: false}}
          >
            <Stack.Screen
              name="List"
              component={List}
              options={{animation: 'slide_from_bottom'}}
            />
            <Stack.Screen
              name="AddNew"
              component={AddNew}
              options={{animation: 'slide_from_bottom'}}
            />
            <Stack.Screen
              name="Update"
              component={Update}
              options={{animation: 'slide_from_bottom'}}
            />
          </Stack.Navigator>
        </NavigationContainer>
  );
};

export default App;
