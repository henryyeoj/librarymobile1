import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookFormScreen from './screens/BookFormScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BookForm">
        <Stack.Screen name="BookForm" component={BookFormScreen} options={{ title: 'LibraryMobile — Book Form' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Submission Complete' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}