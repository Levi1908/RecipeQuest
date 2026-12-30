import { Colors } from "@/constants/theme";
import { Stack } from "expo-router";

export default function AuthLayout() {
    return (
        <Stack
        screenOptions={{
          headerShown: false,
          title: "",
          headerBackTitle:"Auth",
          contentStyle: {
            backgroundColor: Colors.background,
          },
        }}
        >
            <Stack.Screen
                name="login"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="signup"
                options={{ headerShown: false }}
            />
        </Stack>
    );
}