import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function PinInput({ onComplete }) {
  const [pin, setPin] = useState(['', '', '', '']);

  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];

  const handleChange = (text, index) => {
    if (!/^\d?$/.test(text)) return; // sirf number allow

    const newPin = [...pin];
    newPin[index] = text;
    setPin(newPin);

    // next input focus
    if (text && index < 3) {
      inputRefs[index + 1].current.focus();
    }

    // jab 4 digit complete ho jaye
    if (newPin.every(v => v !== '') && onComplete) {
      onComplete(newPin.join(''));
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && pin[index] === '' && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  return (
    <View style={styles.container}>
      {pin.map((value, index) => (
        <TextInput
          key={index}
          ref={inputRefs[index]}
          style={styles.input}
          value={value}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={1}
          secureTextEntry
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 213,
    height:50

  },
  input: {
    width: 49.3,
    height: 50.6,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 22,
    backgroundColor:"#F8F8F8"
  },
});
