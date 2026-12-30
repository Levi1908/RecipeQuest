import { LogoutButton } from "@/components/Buttons/LogoutButton";
import MyLikes from "@/components/Profile/MyLikes";
import MyRecipes from "@/components/Profile/MyRecipes";
import ProfileCard from "@/components/Profile/ProfileCard";
import ShoppingList from "@/components/Profile/ShoppingList";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { commonStyles } from "../../styles/commonStyles";

type ProfileTab = "recipes" | "likes" | "shopping";

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("recipes");
  return (
    <ScrollView style={commonStyles.screen}>
      <Text style={commonStyles.heading}>Profile</Text>

      <ProfileCard />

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
            My recipes
          </Text>
        </Pressable>

        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "likes" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("likes")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "likes" && commonStyles.profileTabTextActive,
            ]}
          >
            My Likes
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

      {activeTab === "recipes" && <MyRecipes />}
      {activeTab === "likes" && <MyLikes />}
      {activeTab === "shopping" && <ShoppingList />}

      <LogoutButton />
      <View style={commonStyles.footer}></View>
    </ScrollView>
  );
}
