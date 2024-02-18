import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  SafeAreaView,
  StatusBar,
  Platform,
  LogBox,
} from 'react-native';
import AppRoutes from './src/navigations/AppRoutes';
import Colors from './src/constants/Colors';

function App(): React.JSX.Element {
  const isAndroid = Platform.OS === 'android';
  LogBox.ignoreAllLogs()

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar
        barStyle={isAndroid ? 'light-content' : 'dark-content'}
        backgroundColor={Colors['light']?.PRIMARY}
      />
      <NavigationContainer>
        <AppRoutes />
      </NavigationContainer>
    </SafeAreaView>
  );
}

export default App;
