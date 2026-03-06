import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, StatusBar, Animated } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { COLORS } from "../theme/colors";
import { FONT, FONT_FAMILY } from "../theme/typography";

export default function SplashScreen({ navigation }) {
  const logoScale = useRef(new Animated.Value(0.6)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslate = useRef(new Animated.Value(16)).current;

  const taglineOpacity = useRef(new Animated.Value(0)).current;

  const dotsOpacity = useRef(new Animated.Value(0.2)).current;

  useEffect(() => {
    // Logo bounce + rotate
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        useNativeDriver: true,
        friction: 4,
        tension: 120,
      }),

      Animated.timing(logoRotate, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();

    // Title fade + slide up
    Animated.sequence([
      Animated.delay(250),
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(titleTranslate, {
          toValue: 0,
          duration: 550,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Tagline fade
    Animated.sequence([
      Animated.delay(550),
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
    ]).start();

    // Loading dots pulse
    const dotsLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(dotsOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(dotsOpacity, {
          toValue: 0.2,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );
    dotsLoop.start();

    // Navigate after 2 sec
    const timer = setTimeout(() => {
      navigation.replace("Login");
      // navigation.replace("AppDrawer");
    }, 2000);

    return () => {
      clearTimeout(timer);
      dotsLoop.stop();
    };
  }, []);

  const rotate = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "10deg"],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoBox,
          {
            transform: [{ scale: logoScale }, { rotate }],
          },
        ]}
      >
        <Ionicons name="cart" size={44} color={COLORS.primary} />
      </Animated.View>

      {/* App Name */}
      <Animated.Text
        style={[
          styles.appName,
          {
            opacity: titleOpacity,
            transform: [{ translateY: titleTranslate }],
          },
        ]}
      >
        MyApp
      </Animated.Text>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Fast • Simple • Secure
      </Animated.Text>

      {/* Loading Dots */}
      <Animated.Text style={[styles.dots, { opacity: dotsOpacity }]}>
        • • •
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },

  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: "rgba(124, 116, 218, 0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  appName: {
    fontSize: FONT.title,
    fontFamily: FONT_FAMILY.bold,
    color: COLORS.primary,
    letterSpacing: 0.6,
  },

  tagline: {
    marginTop: 6,
    fontSize: 14,
    fontFamily: FONT_FAMILY.medium,
    color: "rgba(79, 70, 229, 0.85)",
  },

  dots: {
    marginTop: 14,
    fontSize: 18,
    fontFamily: FONT_FAMILY.bold,
    color: "rgba(79, 70, 229, 0.75)",
    letterSpacing: 6,
  },
});
