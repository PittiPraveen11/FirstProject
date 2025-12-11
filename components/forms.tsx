import { StyleSheet, Text, View , TextInput, Button ,TouchableOpacity } from 'react-native'
import React, { useState, useMemo } from 'react'
import { Picker } from '@react-native-picker/picker'
import { Dropdown } from 'react-native-element-dropdown';
import RadioGroup, {RadioButtonProps} from 'react-native-radio-buttons-group';




export default function forms() {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [currency, setCurrency] = React.useState('US Dollars');
    const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
    
    function submithandler() {
        console.log(username, password);
    }

    const [selected, setSelected] = useState(undefined);
  const data = [
    { label: 'One', value: '1' },
    { label: 'Two', value: '2' },
    { label: 'Three', value: '3' },
    { label: 'Four', value: '4' },
    { label: 'Five', value: '5' },
  ];
  const radioButtons: RadioButtonProps[] = useMemo(() => ([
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


  return (
    <View>
         <View>
            <View>
                <TextInput
                    style={styles.input}
                    placeholder='Username'
                    value={username}
                    onChangeText={setUsername}                    
                />
                <TextInput
                    style={styles.input}
                    placeholder='Password'
                    value={password}
                    secureTextEntry = {true}
                    onChangeText={setPassword}
                    // keyboardType='numeric'
                />
                <Picker
                selectedValue={currency}
                style={styles.picker}
                onValueChange={e => setCurrency(e)}>
                <Picker.Item label="USD" value="US Dollars" />
                <Picker.Item label="EUR" value="Euro" />
                <Picker.Item label="NGN" value="Naira" />
                </Picker>
                <Text style={styles.text}>
                Selected: {currency}
                </Text>
                <Dropdown 
                style={styles.dropdown}
                // placeholderStyle={styles.placeholderStyle}
                // selectedTextStyle={styles.selectedTextStyle}
                // itemTextStyle={styles.itemTextStyle}
                labelField="label"
                 valueField="value" 
                 data={data} 
                 search

                 value={selected}
                 onChange={e => setSelected(e.value)} 
                 />
                 <View>
                <Text style={styles.text}>Select an option</Text>
                <RadioGroup 
                    radioButtons={radioButtons} 
                    onPress={setSelectedId}
                    selectedId={selectedId}
                    containerStyle={styles.radioGroup}
                    layout='row'
                />
                </View>
                <Text style={styles.text}>
                Selected: {selectedId}
                </Text>
                <Button
                    title='Submit'
                    onPress={submithandler}
                />


            </View>
         </View>
    </View>
  )
}

const styles = StyleSheet.create({

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    picker: {
        borderWidth: 10,
        borderColor: 'red',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    dropdown: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    placeholderStyle: {
        fontSize: 16,
        color: '#ccc',
    },
    selectedTextStyle: {
        fontSize: 16,
        color: '#ccc',
    },
    itemTextStyle: {
        fontSize: 16,
        color: '#ccc',
    },
    text: {
        fontSize: 16,
        color: 'black',
        marginBottom: 15,
    },
    radioGroup: {
        flexDirection: 'row',
        marginBottom: 15,
    },
})




































































































// import React, { useState } from 'react';
// import { View, TextInput, Button, Text, StyleSheet } from 'react-native';

// const MyForm = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const handleSubmit = () => {
//     console.log('Username:', username);
//     console.log('Password:', password);
//     // Add logic to send data to a backend or perform validation
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.label}>Username:</Text>
//       <TextInput
//         style={styles.input}
//         onChangeText={setUsername}
//         value={username}
//         placeholder="Enter your username"
//       />

//       <Text style={styles.label}>Password:</Text>
//       <TextInput
//         style={styles.input}
//         onChangeText={setPassword}
//         value={password}
//         placeholder="Enter your password"
//         secureTextEntry={true} // For password fields
//       />

//       <Button title="Submit" onPress={handleSubmit} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 5,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 10,
//     marginBottom: 15,
//     borderRadius: 5,
//   },
// });

// export default MyForm;
