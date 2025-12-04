import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { NavigationProp } from '@react-navigation/native'
export default function Profile ({ navigation }: { navigation: NavigationProp<any> }) {
  return (
    <View>
    <Text>profile</Text>
    <Button title="login" onPress={() => navigation.navigate('Login')} />
    <Button title="premium" onPress={() => navigation.navigate('Premium')} />
    <Button title="home" onPress={() => navigation.navigate('Home')} />
    <Button title="details" onPress={() => navigation.navigate('Details')} />
  </View>   
  )
}
 

const styles = StyleSheet.create({})