import React, { useRef } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";
import { SPACING } from "../theme/spacing";
import { FONT } from "../theme/typography";

export default function OtpInput6({ value, onChange }) {
  const inputsRef = useRef([]);

  const otpArray = Array.from({ length: 6 }, (_, i) => value[i] || "");

  const focusInput = (index) => {
    if (index >= 0 && index < 6) {
      inputsRef.current[index]?.focus();
    }
  };

  const handleChangeText = (text, index) => {
    const digit = text.replace(/[^0-9]/g, "");

    // if user pasted 6 digits
    if (digit.length > 1) {
      const pasted = digit.slice(0, 6);
      onChange(pasted);
      focusInput(Math.min(pasted.length, 5));
      return;
    }

    const newOtp = value.split("");
    newOtp[index] = digit;

    const finalOtp = newOtp.join("").slice(0, 6);
    onChange(finalOtp);

    if (digit) focusInput(index + 1);
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace") {
      if (otpArray[index]) {
        // clear current
        const newOtp = value.split("");
        newOtp[index] = "";
        onChange(newOtp.join(""));
      } else {
        // move back
        focusInput(index - 1);
        const newOtp = value.split("");
        newOtp[index - 1] = "";
        onChange(newOtp.join(""));
      }
    }
  };

  return (
    <View style={styles.row}>
      {otpArray.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => (inputsRef.current[index] = ref)}
          value={digit}
          onChangeText={(text) => handleChangeText(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={1}
          style={[
            styles.box,
            digit ? styles.boxFilled : null,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: SPACING.sm,
  },

  box: {
    width: 45,
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    textAlign: "center",
    fontSize: FONT.input,
    backgroundColor: COLORS.inputBg,
    color: COLORS.text,
    fontWeight: "700",
  },

  boxFilled: {
    borderColor: COLORS.primary,
  },
});
