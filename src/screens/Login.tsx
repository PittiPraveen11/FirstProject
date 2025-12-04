import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
type loginprops = NativeStackScreenProps<RootStackParamList, 'Login'>;
export default function Login ({ navigation }: loginprops) {
  return (
    <View>
      <Text>login</Text>
      <Button title="home" onPress={() => navigation.navigate('Home')} />
      <Button title="premium" onPress={() => navigation.navigate('Premium')} />
      <Button title="profile" onPress={() => navigation.navigate('Profile')} />
      <Button title="details" onPress={() => navigation.navigate('Details', { profileid: '123' })} />
      <Button title="login" onPress={() => navigation.pop()} />
    </View>
  )
}


const styles = StyleSheet.create({})