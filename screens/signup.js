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
      source={require('../assets/signup-bg.png')}
      style={styles.bg}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <Image
          style={{ width: 110, height: 110, marginTop: 30,marginBottom:35 }}
          source={require('../assets/signup-img.png')}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#D2D2D2"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#D2D2D2"
          secureTextEntry={true}
        />

        <View style={styles.input}>
          <Picker
            selectedValue={selectedCountry}
            onValueChange={(value) => {
              setSelectedCountry(value);
              if (countries[value]) {
                setFlag(countries[value]);
              }
            }}
            style={styles.hiddenPicker}
          >
            <Picker.Item label="Select" value="" />
            <Picker.Item label="India" value="India" />
            <Picker.Item label="UK" value="UK" />
          </Picker>


          <View pointerEvents="none" style={styles.visibleRow}>
            <Image source={{ uri: flag }} style={styles.flag} />
          </View>

          <TextInput
            style={styles.input1}
            placeholder="Number"
               placeholderTextColor="#D2D2D2"
            value={mobile}
            onChangeText={(text) => {
              const numericValue = text.replace(/[^0-9]/g, '');
              setMobile(numericValue);
            }}
            keyboardType="numeric"
            maxLength={10}
          />
        </View>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('Pass')}
        >


          <Text style={styles.logoutText}>Done</Text>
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
    fontSize: 50,
    fontWeight: 'bold',
    width: 200,
    marginTop: 50,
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


  logoutBtn: {
    backgroundColor: '#004CFF',
    padding: 12,
    borderRadius: 15,
    marginTop: 20,
    height:61,
    justifyContent:"center",
    marginTop:"40%"
   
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
    marginTop: 10,
    borderRadius: 50,
    color: "#D2D2D2"

  },
  input1: {
    width: "60%",
    height: 50.37,
    paddingTop: 20,
    backgroundColor: "#F8F8F8",
    marginTop: -15,
    color: "#D2D2D2"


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
});
