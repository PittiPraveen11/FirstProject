import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer, NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator<RootStackParamList>();
import Login from './screens/Login';
import Premium from './screens/Premium';
import Profile from './screens/Profile';
import Details from './screens/Details';
import Home from './screens/Home';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
export type RootStackParamList = {
  Login: undefined;
  Premium: undefined;
  Profile: undefined;
  Details: {profileid: string};
  Home: undefined;

};
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Premium" component={Premium} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Details" component={Details} />
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
  

export default App

const styles = StyleSheet.create({})