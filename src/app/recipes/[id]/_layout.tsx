import { Stack } from "expo-router";
import { View } from "react-native";
import { Colors } from "@/constants/theme";

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <Stack
        screenOptions={{
          headerShown: false,
          title: "",
          headerBackTitle:"Recipes",
          contentStyle: {
            backgroundColor: Colors.background,
          },
        }}
      />
    </View>
  );
}