import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Login({ navigation }) {
    return (
        <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={true}
        >
            <View style={styles.box}>
                <Image
                    source={{
                        uri: "https://files.softicons.com/download/system-icons/windows-8-metro-invert-icons-by-dakirby309/png/256x256/Internet%20Shortcuts%20&%20Manufacturers/Windows%20Marketplace.png"
                    }}
                    style={{ width: 81.4, height: 92 }}
                />
            </View>

            <Text style={styles.title}>Shoppe</Text>

            <Text style={styles.text}>
                Beautiful eCommerce UI Kit for your online store
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.replace('Login1')}
            >
                <Text style={styles.buttonText}>Let's get started</Text>
            </TouchableOpacity>
           
            <TouchableOpacity
                style={styles.singbutton}
                onPress={() => navigation.replace('signup')}
            >
                <Text style={styles.singbuttonText}>I already have an account</Text>
                <Ionicons style={{backgroundColor:"#004cff",width:30,height:30,borderRadius:30,textAlign:"center",justifyContent:"center",paddingTop:2,marginTop:-3,marginLeft:15}} name="arrow-forward" size={24} color="#ffffffff" />
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
        width: "screen",
        height:812,
    },
    text: {
        lineHeight: 33,
        fontSize: 19,
        color: "#202020",
        textAlign: "center",
        marginTop: 10,
        width:249,
        height:59,
        fontWeight:"light",
        marginLeft:50


    },
    box: {
        width: 134,
        height: 134,
        borderRadius: 80,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        alignSelf: 'center',
        marginBottom: 20,
        marginTop:150,

        elevation: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    title: {
        fontSize: 52,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#004CFF',
        padding: 15,
        borderRadius: 20,
        width: "90%",
        height: 61,
        alignSelf: 'center',
        marginTop: 200,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#F3F3F3',
        textAlign: 'center',
        fontSize: 22,
    },
     singbutton: {
        padding: 1,
        width: 213,
        height: 40,
        alignSelf: 'center',
        marginTop: 20,
        justifyContent: 'center',
        flexDirection:"row",
        
    },
    singbuttonText: {
        color: '#646464ff',
        textAlign: 'center',
        fontSize: 15,
    },
});
