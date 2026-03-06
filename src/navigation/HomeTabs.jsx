// import React from "react";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import Ionicons from "react-native-vector-icons/Ionicons";

// import ProfileScreen from "../screens/ProfileScreen";
// import SettingsScreen from "../screens/SettingsScreen";
// import ProductsScreen from "../screens/ProductsScreen";

// import { COLORS } from "../theme/colors";

// const Tab = createBottomTabNavigator();

// export default function HomeTabs() {
//   return (
//     <Tab.Navigator 
//       // screenOptions={{ 
//       //   headerShown: false 
//       // }}
//       screenOptions={({ route }) => ({
//         headerShown: false,

//         tabBarIcon: ({ focused, color, size }) => {
//           let iconName;

//           if (route.name === "Products") {
//             iconName = focused ? "cart" : "cart-outline";
//           } else if (route.name === "Profile") {
//             iconName = focused ? "person" : "person-outline";
//           } else if (route.name === "Settings") {
//             iconName = focused ? "settings" : "settings-outline";
//           }

//           return <Ionicons name={iconName} size={size} color={color} />;
//         },

//         tabBarActiveTintColor: COLORS.primary,
//         tabBarInactiveTintColor: "#999",
//         tabBarStyle: {
//           height: 60,
//           paddingBottom: 8,
//           paddingTop: 8,
//           borderTopLeftRadius: 18,
//           borderTopRightRadius: 18,
//         },
//         tabBarLabelStyle: {
//           fontSize: 12,
//           fontWeight: "600",
//         },
//       })}
//     >
//       <Tab.Screen name="Products" component={ProductsScreen} />
//       <Tab.Screen name="Profile" component={ProfileScreen} />
//       <Tab.Screen name="Settings" component={SettingsScreen} />
//     </Tab.Navigator>
//   );
// }


import React, { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";
import ProductsScreen from "../screens/ProductsScreen";

import { COLORS } from "../theme/colors";
import { FONT_FAMILY, FONT } from "../theme/typography";

const Tab = createBottomTabNavigator();

/* ------------------ Custom Animated Icon Component ------------------ */
function AnimatedTabIcon({ iconName, focused, color }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: focused ? 1.18 : 1,
      useNativeDriver: true,
      friction: 4,
      tension: 120,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Ionicons
        name={iconName}
        size={focused ? 28 : 22} // ✅ Active icon bigger
        color={color}
      />
    </Animated.View>
  );
}

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === "Products") {
            iconName = focused ? "cart" : "cart-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          } else if (route.name === "Settings") {
            iconName = focused ? "settings" : "settings-outline";
          }

          return (
            <AnimatedTabIcon
              iconName={iconName}
              focused={focused}
              color={color}
            />
          );
        },

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "#999",

        tabBarStyle: {
          height: 68,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        },

        // ✅ Label style with dynamic focus
        // tabBarLabelStyle: ({ focused }) => ({
        //   fontFamily: focused ? FONT_FAMILY.bold : FONT_FAMILY.medium,
        //   fontSize: focused ? 13 : 11, // active label bigger
        //   //fontWeight: focused ? "800" : "600",
        //   marginTop: 2,
        // }),
        tabBarLabel: ({ focused, color }) => (
          <Text
            style={{
              fontFamily: focused ? FONT_FAMILY.bold : FONT_FAMILY.medium,
              fontSize: focused ? 11 : 9, // ✅ size increased properly
              color,
              marginTop: 0,
            }}
          >
            {route.name}
          </Text>
        ),
        tabBarIconStyle: {
          marginBottom: 1,
        },
      })}
    >
      <Tab.Screen name="Products" component={ProductsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
