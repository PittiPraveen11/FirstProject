import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

// Navigation
import { NavigationContainer} from "@react-navigation/native"
import {createNativeStackNavigator} from "@react-navigation/native-stack"

// screens
import Home from './screens/Home'
import Details from './screens/Details'
import Login from './screens/Login'
import Register from './screens/Register'
import FlatCard from './screens/FlatCard'
import Durlabdarshan from './screens/Durlabdarshan'

export type RootStackPramList = {
  Login: undefined;
  Home: undefined;
  Register: undefined;
  Durlabdarshan: undefined;
  FlatCard: undefined;
  Details: {product: Product}
}

const Stack = createNativeStackNavigator<RootStackPramList>()

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Login'>
        <Stack.Screen
        name="Durlabdarshan"
        component={Durlabdarshan}
        />
        <Stack.Screen
        name="Login"
        component={Login}
        options={{
          title: "Login"
        }}
        />
        <Stack.Screen
        name="Register"
        component={Register}
        options={{
          title: "Register"
        }}
        />
        <Stack.Screen
        name="Home"
        component={Home}
        options={{
          title: "Trending Products"
        }}
        />
        <Stack.Screen
        name="Details"
        component={Details}
        options={{
          title: "Product details"
        }}
        />
        <Stack.Screen
        name="FlatCard"
        component={FlatCard}
        options={{
          title: "Flat Card"
        }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App