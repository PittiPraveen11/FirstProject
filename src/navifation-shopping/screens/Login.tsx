import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React  from 'react'
import { Divider, PaperProvider } from 'react-native-paper';
import {  useState } from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { RootStackPramList } from '../App';

type LoginProps = NativeStackScreenProps<RootStackPramList, "Login">;

export default function Login({ navigation }: LoginProps) {

    const [selected, setSelected] = useState(undefined);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [formvalues, setFormvalues] = useState<{username: string, password: string, selected: string | undefined, selectedId: string | undefined}[]>([]);
    const [selectedId, setSelectedId] = useState<string | undefined>(undefined);



     function submitter() {

         navigation.replace('Durlabdarshan');

    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ padding: 15 }}>
            <PaperProvider>
              <View style={styles.container}>
                <Text style={styles.title}>Form Registration</Text>
      
                <Divider style={{ marginBottom: 15 }} />
      
                <TextInput
                  placeholder="Enter username"
                  style={styles.input}
                  value={username}
                  onChangeText={setUsername}
                />
      
                <TextInput
                  placeholder="Enter password"
                  style={styles.input}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
                  <Divider style={{ marginBottom: 15 }} /> 
                <Button title="Login" onPress={submitter} />
                <Divider style={{ marginBottom: 15 }} /> 
                <Button title="Register" onPress={() => navigation.navigate('Register')} />
                 
      
      
              </View>
            </PaperProvider>
          </ScrollView>
        </SafeAreaView>
      );
      
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    container: {
        padding: 10,
        marginBottom: 15,
    },
    divider: {
        marginBottom: 15,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    dropdown: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    radioGroup: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    formvalues: {
        padding: 10,    
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    },
    text: {
        fontSize: 16,
        color: 'black',
        marginBottom: 15,
    },
})