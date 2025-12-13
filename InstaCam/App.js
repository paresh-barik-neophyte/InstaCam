/**
 * InstaCam - React Native Camera Application
 */

import React, {useEffect} from 'react';
import {StatusBar, LogBox, View, Text, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from './src/store';
import {initDatabase} from './src/services/database';

// Navigators
import BottomTabNavigator from './src/navigation/BottomTabNavigator';

// Screens
import ImageEditorScreen from './src/screens/ImageEditorScreen';
import VideoPreviewScreen from './src/screens/VideoPreviewScreen';

// Components
import LoadingState from './src/components/LoadingState';

// Ignore specific warnings
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
  'ViewPropTypes will be removed',
]);

const Stack = createStackNavigator();

function AppContent() {
  useEffect(() => {
    // Initialize database on app start
    initDatabase().catch(error => {
      console.error('Failed to initialize database:', error);
    });
  }, []);

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Main" component={BottomTabNavigator} />
        <Stack.Screen 
          name="ImageEditor" 
          component={ImageEditorScreen}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
        <Stack.Screen 
          name="VideoPreview" 
          component={VideoPreviewScreen}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingState message="Loading InstaCam..." />} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}

export default App;
