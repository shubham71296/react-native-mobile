import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import Ionicons from "react-native-vector-icons/Ionicons";

import HomeTabs from "./HomeTabs";
import ContactScreen from "../screens/ContactScreen";

import { COLORS } from "../theme/colors";
import { FONT_FAMILY, FONT } from "../theme/typography";

const Drawer = createDrawerNavigator();

/* -------------------- Drawer Header Component -------------------- */
function DrawerHeader() {
  return (
    <View style={styles.drawerHeader}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>M</Text>
      </View>

      <View style={{ marginLeft: 12 }}>
        <Text style={styles.name}>Mayank</Text>
        <Text style={styles.subText}>Welcome back 👋</Text>
      </View>
    </View>
  );
}

/* -------------------- Custom Drawer Content -------------------- */
function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ paddingTop: 0 }}
    >
      <DrawerHeader />

      {/* Drawer Items */}
      <View style={{ paddingTop: 6 }}>
        <DrawerItemList {...props} />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      //screenOptions={{
      screenOptions={({ navigation }) => ({
        headerShown: true,
        
        headerRight: () => (
          <TouchableOpacity
            onPress={() =>
              Alert.alert("Logout", "Are you sure?", [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Logout",
                  style: "destructive",
                  onPress: () => {
                    // navigation replace here
                    navigation.replace("Login")
                  },
                },
              ])
            }
            style={{ marginRight: 16 }}
          >
            <Ionicons name="log-out-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        ),

        headerTitleStyle: {
          fontFamily: FONT_FAMILY.bold,
          fontSize: 18,
        },
        //headerTitleAlign: "center",

        drawerActiveTintColor: COLORS.primary,
        drawerInactiveTintColor: "#64748B",

        // ✅ More spacing between icon & label
        drawerIconStyle: {
          marginRight: -6,
        },

        drawerLabelStyle: {
          fontFamily: FONT_FAMILY.semibold,
          fontSize: FONT.label,
         // marginLeft: -8, // ✅ icon ke close nahi
        },

        drawerItemStyle: {
          borderRadius: 14,
          marginHorizontal: 10,
          marginVertical: 4,
          paddingVertical: 4,
        },

        drawerActiveBackgroundColor: "rgba(79, 70, 229, 0.12)",

        drawerStyle: {
          width: 280,
          backgroundColor: "#fff",
          borderBottomWidth:1,
          borderColor:'#b1d2f5',
          // Shadow (iOS)
          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowRadius: 18,
          shadowOffset: { width: 6, height: 0 },

          // Shadow (Android)
          elevation: 18,
        },
      })}
     // }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeTabs}
        options={{
          drawerIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={22}
              color={color}
            />
          ),
          drawerLabel: "Home",
        }}
      />

      <Drawer.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          drawerIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "call" : "call-outline"}
              size={22}
              color={color}
            />
          ),
          drawerLabel: "Contact Us",
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerHeader: {
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 6,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: 22,
    color: "#fff",
  },

  name: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: 16,
    color: "#0F172A",
  },

  subText: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: 12,
    marginTop: 2,
    color: "#64748B",
  },
});
