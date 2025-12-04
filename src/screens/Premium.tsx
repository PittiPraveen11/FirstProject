import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { NavigationProp } from '@react-navigation/native'
export default function Premium ({ navigation }: { navigation: NavigationProp<any> }) {
  return (
    <View>
    <Text>premium</Text>
    <Button title="login" onPress={() => navigation.navigate('Login')} />
    <Button title="home" onPress={() => navigation.navigate('Home')} />
    <Button title="profile" onPress={() => navigation.navigate('Profile')} />
     <Button title="details" onPress={() => navigation.navigate('Details')} />   
  </View>
  )
}
 

const styles = StyleSheet.create({})