import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";

import { COLORS } from "../theme/colors";
import { SPACING } from "../theme/spacing";
import { FONT, FONT_FAMILY } from "../theme/typography";

import OtpInput6 from "../components/OtpInput6";

export default function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleSendOtp = async () => {
    if (loading) return;

    if (mobile.length !== 10) {
      Alert.alert("Invalid Mobile", "Please enter a valid 10 digit number.");
      return;
    }

    try {
      setLoading(true);

      // ✅ Call your API here
      // await sendOtpApi(mobile);

      setOtpSent(true);
      setTimer(30);
      setOtp("");
      Alert.alert("OTP Sent", "OTP has been sent to your mobile number.");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (loading) return;

    if (otp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter a valid 6 digit OTP.");
      return;
    }

    try {
      setLoading(true);

      // ✅ Call your API here
      // await verifyOtpApi(mobile, otp);

      navigation.replace("AppDrawer");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleChangeMobile = () => {
    setOtp("");
    setOtpSent(false);
    setTimer(0);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to MyApp</Text>
          <Text style={styles.subtitle}>Login using Mobile OTP</Text>
        </View>

        <View style={styles.card}>
          {!otpSent && (
            <View>
              <Text style={styles.label}>Mobile Number</Text>
              <TextInput
                placeholder="Enter mobile number"
                placeholderTextColor={COLORS.subText}
                value={mobile}
                onChangeText={(text) => setMobile(text.replace(/[^0-9]/g, ""))}
                style={styles.input}
                keyboardType="number-pad"
                maxLength={10}
                editable={!otpSent}
              />
            </View>
          )}

          {otpSent && (
            <Text style={styles.sentToText}>
              OTP sent to +91 {mobile}
            </Text>
          )}

          {otpSent && (
            <View>
              <Text style={styles.label}>OTP</Text>
              {/* <TextInput
                placeholder="Enter 6 digit OTP"
                placeholderTextColor={COLORS.subText}
                value={otp}
                onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, ""))}
                style={styles.input}
                keyboardType="number-pad"
                maxLength={6}
              /> */}
              <OtpInput6
                value={otp}
                onChange={setOtp}
              />
            </View>
          )}

          {!otpSent ? (
            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.7 }]}
              onPress={handleSendOtp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Send OTP</Text>
              )}
            </TouchableOpacity>
          ) : (
            <View>
              <TouchableOpacity
                style={[styles.button, loading && { opacity: 0.7 }]}
                onPress={handleVerifyOtp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Verify OTP</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleChangeMobile}
                style={styles.linkBtn}
              >
                <Text style={styles.linkText}>Change Mobile Number</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSendOtp}
                //disabled={loading}
                disabled={loading || timer > 0}
                style={styles.linkBtn}
              >
                {/* <Text style={styles.linkText}>Resend OTP</Text> */}
                <Text
                  style={[
                    styles.linkText,
                    timer > 0 && { opacity: 0.5 },
                  ]}
                >
                  {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don’t have an account?</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate("Signup")}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={{ paddingHorizontal: 6, paddingVertical: 4 }}
            >
              <Text style={styles.signupText}>Signup</Text>
            </TouchableOpacity>
          </View> */}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    justifyContent: "center",
  },

  header: {
    marginBottom: SPACING.xl,
    alignItems: "center",
    marginTop: 50,
  },

  title: {
    textAlign:'center',
    fontSize: FONT.title,
    color: COLORS.text,
    fontFamily: FONT_FAMILY.bold,
  },

  subtitle: {
    fontSize: FONT.subtitle,
    color: COLORS.subText,
    fontFamily: FONT_FAMILY.medium,
    marginTop: SPACING.xs,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: SPACING.lg,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  label: {
    fontFamily: FONT_FAMILY.semibold,
    fontSize: FONT.label,
    //fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    fontSize: FONT.input,
    fontFamily: FONT_FAMILY.medium,
    backgroundColor: COLORS.inputBg,
    color: COLORS.text,
  },

  button: {
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: SPACING.lg,
  },

  buttonText: {
    color: COLORS.white,
    fontSize: FONT.button,
    //fontWeight: "700",
    fontFamily: FONT_FAMILY.bold,
  },

  linkBtn: {
    marginTop: 14,
    alignItems: "center",
  },

  linkText: {
    color: COLORS.primary,
    //fontWeight: "700",
    fontFamily: FONT_FAMILY.semibold,
    fontSize: 14,
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: SPACING.lg,
    alignItems: "center",
  },

  footerText: {
    fontSize: 14,
    color: COLORS.subText,
  },

  signupText: {
    color: COLORS.primary,
    fontWeight: "700",
  },
  sentToText: {
    marginTop: 4,
    marginBottom: 10,
    color: COLORS.subText,
    fontFamily: FONT_FAMILY.medium,
    fontSize: 13,
    textAlign: "center",
  },
});
