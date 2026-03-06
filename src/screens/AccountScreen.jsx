import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function AccountScreen({ navigation }) {
  const goToDetail = () => {
    navigation.navigate("AccountDetail");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Account Screen (No Tabs)</Text>

      <TouchableOpacity
        onPress={goToDetail}
        style={{
          backgroundColor: "black",
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white" }}>Go to Account Detail</Text>
      </TouchableOpacity>
    </View>
  );
}
