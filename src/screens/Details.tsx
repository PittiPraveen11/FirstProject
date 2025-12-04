import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
type detailprops = NativeStackScreenProps<RootStackParamList, 'Details'>;
export default function Details ({ route, navigation }: detailprops) {
    const profileid = route?.params?.profileid ?? 'No ID passed';
  return (
    <View>
    <Text>details</Text>
    <Text>profileid: {profileid}</Text>
    <Button title="login" onPress={() => navigation.navigate('Login')} />
    <Button title="premium" onPress={() => navigation.pop(2)} />
    <Button title="profile" onPress={() => navigation.popToTop} />
    <Button title="home" onPress={() => navigation.navigate('Home')} />
  </View>
  )
}
 

const styles = StyleSheet.create({})