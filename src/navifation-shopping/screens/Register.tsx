import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React  from 'react'
import { Divider, PaperProvider } from 'react-native-paper';
import { Dropdown } from 'react-native-element-dropdown';
import { useMemo, useState } from 'react'
import RadioGroup from 'react-native-radio-buttons-group';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { RootStackPramList } from '../App';

type RegisterProps = NativeStackScreenProps<RootStackPramList, "Register">;

export default function Register({ navigation }: RegisterProps) {

    const [selected, setSelected] = useState(undefined);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [formvalues, setFormvalues] = useState<{username: string, password: string, selected: string | undefined, selectedId: string | undefined}[]>([]);
    const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
    const hello = [
        { label: 'One', value: '1' },
        { label: 'Two', value: '2' },
        { label: 'Three', value: '3' },
        { label: 'Four', value: '4' },
        { label: 'Five', value: '5' },
      ];
      const radioButtons = useMemo(() => ([
        {
            id: '1', // acts as primary key, should be unique and non-empty string
            label: 'Option 1',
            value: 'option1'
        },
        {
            id: '2',
            label: 'Option 2',
            value: 'option2'
        }
    ]), []);


     function submitter() {
        const copyvalues =[...formvalues]
        copyvalues.push({username, password, selected, selectedId});
         setFormvalues(copyvalues);
         setUsername('');
         setPassword('');
         setSelected(undefined); 
         navigation.navigate('Login');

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
      
                <Dropdown
                  placeholder="Select your country"
                  labelField="label"
                  valueField="value"
                  data={hello}
                  value={selected}
                  onChange={e => setSelected(e.value)}
                  style={styles.dropdown}
                />
      
                <Divider style={{ marginBottom: 15, marginTop: 15 }} />
      
                <Text style={styles.text}>Select Option</Text>
      
                <RadioGroup
                  radioButtons={radioButtons}
                  onPress={setSelectedId}
                  selectedId={selectedId}
                  containerStyle={styles.radioGroup}
                  layout="row"
                />
      
                <Text style={styles.text}>Selected: {selectedId}</Text>
      
                <Button title="Submit" onPress={submitter} />
      
                <Divider style={{ marginBottom: 15, marginTop: 15 }} />
      
                <Text style={styles.text}>Form Values</Text>
      
                {formvalues.map((item, index) => (
                  <View key={index} style={styles.formvalues}>
                    <Text>Username: {item.username}</Text>
                    <Text>Password: {item.password}</Text>
                    <Text>Country: {item.selected}</Text>
                    <Text>Radio: {item.selectedId}</Text>
                  </View>
                ))}
      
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