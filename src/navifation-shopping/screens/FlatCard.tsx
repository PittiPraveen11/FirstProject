import { Linking, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackPramList } from '../App'

type FlatCardProps = NativeStackScreenProps<RootStackPramList, "FlatCard">;

export default function FlatCard({ navigation }: FlatCardProps) {
  function openwebsite(website: string) {
    Linking.openURL(website);
  }
  return (
    <View>
        <ScrollView horizontal={true} style={styles.container}>
            <TouchableOpacity style={[styles.card, styles.cardone ]} onPress={() => navigation.navigate('Home')}>
                <Text>click for home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() =>openwebsite('https://www.google.com')}>
                <Text>click for google</Text>
            </TouchableOpacity>
            <View style={[styles.card, styles.cardone ]}>
                <Text>3</Text>
            </View>
            <View style={styles.card}>
                <Text>4</Text>
            </View>
            <View style={styles.card}>
                <Text>5</Text>
            </View>
            <View style={[styles.card, styles.cardone ]}>
                <Text>6</Text>
            </View>
            <View style={styles.card}>
                <Text>7</Text>
            </View>
            <View style={styles.card}>
                <Text>8</Text>
            </View>
            <View style={[styles.card, styles.cardone ]}>
                <Text>9</Text>
            </View>
            <View style={styles.card}>
                <Text>10</Text>
            </View>
            <View style={[styles.card, styles.cardone ]}>
                <Text>11</Text>
            </View>
        </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { 
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: 'red',

  },
  card: {
    backgroundColor: 'blue',
    width: 100,
    height: 100,
    borderRadius: 10,
    padding: 10,
    margin: 10,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardone : {
    backgroundColor :"green"
  },
})