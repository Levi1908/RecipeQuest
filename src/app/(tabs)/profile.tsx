import { View, Text, ScrollView, Pressable } from "react-native";
import { commonStyles } from "../../styles/commonStyles";
import Favourites from "@/components/Profile/favourites";
import { LogoutButton } from "@/components/Buttons/LogoutButton";
import ShoppingList from "@/components/Profile/shopping-list";
import MyRecipes from "@/components/Profile/my-recipes";
import { useState } from "react";

type ProfileTab = "recipes" | "favourites" | "shopping";

export default function ProfileScreen(){
  const [activeTab, setActiveTab] = useState<ProfileTab>("recipes");
  return (
    <ScrollView style={commonStyles.screen}>
      <Text style={commonStyles.heading}>
      Profile
      </Text>
      <View style={commonStyles.profileTabs}>
        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "recipes" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("recipes")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "recipes" && commonStyles.profileTabTextActive,
            ]}
          >
            Your recipes
          </Text>
        </Pressable>

        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "favourites" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("favourites")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "favourites" && commonStyles.profileTabTextActive,
            ]}
          >
            Favourites
          </Text>
        </Pressable>

        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "shopping" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("shopping")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "shopping" && commonStyles.profileTabTextActive,
            ]}
          >
            Shopping list
          </Text>
        </Pressable>
      </View>
      

      {activeTab === "recipes" && <MyRecipes/>}
      {activeTab === "favourites" && <Favourites/>}
      {activeTab === "shopping" && <ShoppingList/>}

      <LogoutButton/>
      <View style={commonStyles.footer}></View>
    </ScrollView>
  );
}