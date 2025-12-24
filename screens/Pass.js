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
            source={require('../assets/pass-bg.png')}

            style={styles.bg}
            resizeMode="cover"
        >
            <ScrollView contentContainerStyle={styles.container}>
              

               
                <View style={styles.top}>
                    <View style={styles.box}>
                        <Image
                            source={require('../assets/pin-logo.png')}
                            style={{ width: 98, height: 98, borderRadius: 80 }}
                        />
                    </View>

                    <Text style={styles.text}>Setup New Password</Text>
                    <Text style={styles.text2}>Please, setup a new password for your account</Text>
                </View>


                <TextInput
                    style={styles.input}
                    placeholder="New Password"

                    placeholderTextColor="#D2D2D2"
                    secureTextEntry={true}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Repeat Password"
                    placeholderTextColor="#D2D2D2"
                    secureTextEntry={true}
                />

                <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={() => navigation.replace('pin')}
                >


                    <Text style={styles.logoutText}>Save</Text>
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
        fontSize: 21,
        color: '#000',
        fontWeight:"bold",
        lineHeight:30,
        width:209,
        height:30,
        marginLeft:"23.5%",
        marginTop:"5%"
    },
    text2:{
        fontSize:18,
        fontWeight:"light",
        lineHeight:28,
        width:290,
        height:57,
        textAlign:"center",
        marginLeft:"10%",
        marginTop:"3%",
        marginBottom:"5%"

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
    marginTop:"50%"
   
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
        marginTop: 15,
        borderRadius: 10,
        color: "#D2D2D2",
        textAlign:"center"

    },

});
