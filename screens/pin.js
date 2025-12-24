import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ImageBackground } from 'react-native';
import PinInput from '../PinInput';
import { Ionicons } from '@expo/vector-icons';
export default function Pin({ navigation }) {
  const handlePinComplete = (pin) => {
    console.log('Entered PIN:', pin);

    // example: correct pin = 1234
    if (pin === '1234') {
      navigation.replace('Home');
    } else {
      alert('Wrong PIN');
    }
  };

  return (
  <ImageBackground
    source={require('../assets/pin-bg.png')}
    style={styles.bg}
  >
    {/* TOP */}
    <View style={styles.top}>
      <View style={styles.box}>
        <Image
          source={require('../assets/pin-logo.png')}
          style={{ width: 98, height: 98, borderRadius: 80 }}
        />
      </View>

      <Text style={styles.text}>Hello, Romina!!</Text>
    </View>

    {/* CENTER */}
    <View style={styles.center}>
      <Text style={{ fontSize: 17, marginBottom: 20, marginLeft:"9.5%" }}>
        Type your password
      </Text>

      <PinInput onComplete={handlePinComplete} />
    </View>

    {/* BOTTOM */}
    <TouchableOpacity
      style={styles.bottomBtn}
      onPress={() => navigation.replace('Home')}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.logoutText}>Not you? </Text>
        <Ionicons
          name="arrow-forward"
          size={22}
          color="#ffffffff"
          style={styles.arrow}
        />
      </View>
    </TouchableOpacity>
  </ImageBackground>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  text: {
    fontSize: 28,
    marginBottom: 20,
    width: 200,
    height: 36,
    fontWeight: "bold",
    lineHeight: 36,
    marginLeft: "25.4%",
    marginTop: "8.38%"
  },


bottomBtn: {
  alignItems: 'center',
  marginBottom: 40,
  color:"#0000",
  marginTop:"66%"
},

arrow: {
  backgroundColor: '#004cff',
  width: 32,
  height: 32,
  borderRadius: 16,
  textAlign: 'center',
  textAlignVertical: 'center',
  marginLeft: 10,
},

  box: {
    width: 105,
    height: 105,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginLeft: "36%",
    marginTop: "40.34%",

    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  bg: {
    flex: 1,
    width: "100%",
    height: "100%"
  },
  center: {
 marginLeft:"23%",
 marginTop:"2%"
},
  logoutText: {
    color: '#000000ff',
    fontSize: 15,
    fontWeight: 'light',
  },
});
