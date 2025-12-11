import React from 'react'
import { useState } from 'react'
import { View, Text ,SafeAreaViewBase, Button, TextInput, StyleSheet, useColorScheme} from 'react-native'

const App = () => {

// const [title, setTitle] = useState('default ')
   const darkmode = useColorScheme() === 'dark'

  return (
    <>
       <View style= {styles.viewsty} >
        <Text style = {darkmode?styles.blacktext:styles.whitetext}>Hello World</Text>
        {/* <TextInput placeholder="Enter your name" value={title} onChangeText={setTitle} />
        <Text>ss{title}ss</Text>
        <Button title="Change Title" onPress={() => setTitle('default value chnaged')} /> */}
      </View>
    </>
  );
};

 const styles = StyleSheet.create ({
   viewsty : {
    flex : 1,
    alignItems : 'center',
    // justifyContent : 'center',
   
   },
   whitetext :{
    color : "red"
   },
   blacktext :{
    color : "#0000000"
   }

 })

export default App;
