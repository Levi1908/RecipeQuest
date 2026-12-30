import { Stack } from "expo-router";
import { View } from "react-native";
import { Colors } from "@/constants/theme";
import { FavouritesProvider } from "@/contexts/FavouritesContext";
import { ShoppingListProvider } from "@/contexts/ShoppingListContext";
import { RecipesProvider } from "@/contexts/RecipesContext";
import AuthProvider, { AuthContext } from "@/contexts/AuthContext";
import { useContext } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { commonStyles } from "@/styles/commonStyles";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export default function RootLayout() {
  function RootNavigator() {
    const { session, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <View style={commonStyles.screen}>
                <LoadingScreen />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: Colors.background }}>
            <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: {
                    backgroundColor: Colors.background,
                  },
                }}
              >
                <Stack.Protected guard={session === null}>
                    <Stack.Screen name="(auth)" />
                </Stack.Protected>

                <Stack.Protected guard={session !== null}>
                  <Stack.Protected guard={session !== null}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="recipes/newRecipe" />
                    <Stack.Screen name="recipes/[id]" />
                  </Stack.Protected>
                </Stack.Protected>
            </Stack>
        </View>
    );
  }
  return (
    <AuthProvider>
      <RecipesProvider>
        <FavouritesProvider>
          <ShoppingListProvider>
              <RootNavigator/>
          </ShoppingListProvider>
        </FavouritesProvider>
      </RecipesProvider>
    </AuthProvider>
  );
}

