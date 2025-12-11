import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Form from './components/form';  
import Details from './components/details'; 

const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  Form: undefined;
  Details: { formvalues: { username: string, password: string, selected: string | undefined, selectedId: string | undefined }[] };

};

const stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen name="Form" component={Form} />
        <Stack.Screen name="Details" component={Details} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
