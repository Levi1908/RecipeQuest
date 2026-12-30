import { Colors, Radius } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            backgroundColor: Colors.background,
          },
          tabBarStyle: {
            position: "absolute",
            borderRadius: Radius.large,
            borderTopWidth: 2,
            borderWidth: 2,
            height: 65,
            width: "90%",
            bottom: 35,
            left: 0,
            right: 0,
            marginHorizontal: "5%",
            backgroundColor: Colors.background,
          },
          animation: "shift",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Ontdekken",
            tabBarIcon: ({ focused, size }) => (
              <Ionicons
                name="home"
                color={focused ? Colors.icons.active : Colors.icons.inactive}
                size={size}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="recipes"
          options={{
            title: "Recepten",
            tabBarIcon: ({ focused, size }) => (
              <Ionicons
                name="book"
                color={focused ? Colors.icons.active : Colors.icons.inactive}
                size={size}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "profile",
            tabBarIcon: ({ focused, size }) => (
              <Ionicons
                name="person-circle-outline"
                color={focused ? Colors.icons.active : Colors.icons.inactive}
                size={size}
              />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
