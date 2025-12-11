import { View, Text, StyleSheet } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Divider } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack'

export default function Details({ route }: NativeStackScreenProps<any, 'Details'>) {
  type FormItem = {
    username: string;
    password: string;
    selected?: string;
    selectedId?: string;
  };
  

  const fed: FormItem[] = route.params?.copyvalues;
  console.log(fed);
  // const route = useRoute();
  // const params = route.params as DetailsRouteParams;
  
  // const { formvalues } = params;
  
  //   const route = useRoute();
  //   const formvalues:RouteProp
  // // const { formvalues } = route.params as { formvalues: { username: string, password: string, selected: string | undefined, selectedId: string | undefined }[] };
  // console.log(formvalues);
  // const [form, setFormvalues] = useState(formvalues);
  // console.log(formvalues);
  // useEffect(() => {
  //   setFormvalues(formvalues);
  // }, [formvalues]);

  return (
        <View style={styles.container}>
          <Text style={styles.title}>Submitted Data</Text>
          <Divider style={{ marginBottom: 15, marginTop: 15 }} />
      {fed.map((item: FormItem, index: number) => {
        return (
          <View key={index} style={{ padding: 10, marginBottom: 15, marginTop: 15 }}>
            <Text style={styles.text}>Username: {item.username}</Text>
            <Text style={styles.text}>Password: {item.password}</Text>
            <Text style={styles.text}>Selected Country: {item.selected}</Text>
            <Text style={styles.text}>Selected Option Id: {item.selectedId}</Text>
            <Divider style={{ marginBottom: 15, marginTop: 15 }} />
          </View>
        );
      })}
    </View>
  );  
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    color: 'black',
    marginBottom: 15,
  },
});
