import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { NavigationProp } from '@react-navigation/native'
export default function Home ({ navigation }: { navigation: NavigationProp<any> }) {
  return (
    <View>
    <Text>home</Text>
    <Button title="login" onPress={() => navigation.navigate('Login')} />
    <Button title="premium" onPress={() => navigation.navigate('Premium')} />
    <Button title="profile" onPress={() => navigation.navigate('Profile')} />
  </View>
  )
}
 

const styles = StyleSheet.create({})