import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function Signup({ navigation }) {
  const [selected, setSelected] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [flag, setFlag] = useState('https://flagcdn.com/w40/in.png');
  const [mobile, setMobile] = useState('');
  const countries = {
    India: 'https://flagcdn.com/w40/in.png',
    UK: 'https://flagcdn.com/w40/gb.png',
  };

  return (
    <ImageBackground
     source={require('../assets/login1-bg.png')}

      style={styles.bg}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Login</Text>

        <Text style={{marginTop:15, fontSize:19,fontWeight:"light"}}>Good to see you back!</Text>


        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#D2D2D2"
          keyboardType="email-address"
          autoCapitalize="none"
        />
          <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('pin')}
        >


          <Text style={styles.logoutText}>Next</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{}}
          onPress={() => navigation.replace('Login')}
        >


          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: 'transparent',
  },
  backBtn: {
    marginTop: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 52,
    fontWeight: 'bold',
    width: 200,
    marginTop: 438,
  },
  hiddenPicker: {
    position: 'absolute',
    width: '20%',
    height: 50,
    color: "#D2D2D2",
    opacity: 0,   // 👈 icon + native text hidden
  },
  visibleRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  flag: {
    width: 28,
    height: 20,
    borderRadius: 3,
    marginRight: 10,
  },
  text: {
    fontSize: 16,
    color: '#000',
  },
  se: {
    flexDirection: 'row',
    marginTop: -55,
  },
  cancel: {
    color: '#0000',
    fontSize: 15,
    fontWeight: 'light',
    textAlign:"center",
   height:26,
   justifyContent:"center",
   lineHeight:26,
   marginTop:25
  
   
  },

   logoutBtn: {
    backgroundColor: '#004CFF',
    padding: 12,
    borderRadius: 15,
    marginTop: 20,
    height:61,
    justifyContent:"center",
    marginTop:"13%"
   
  },
  logoutText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'light',
    textAlign:"center",
   height:31,
   justifyContent:"center",
   lineHeight:31
   
  },
  input: {
    width: 345,
    height: 50.37,
    paddingLeft: 19.76,
    paddingTop: 15.81,
    backgroundColor: "#F8F8F8",
    flexDirection: "row",
    gap: "10%",
    marginTop: 30,
    borderRadius: 50,
    color: "#D2D2D2",

  },
  
});
