import { Backbutton } from "@/components/Buttons/BackButton";
import { LikeButton } from "@/components/Buttons/LikeButton";
import { RemindMeButton } from "@/components/Buttons/RemindMeButton";
import { CookingSteps } from "@/components/CookingSteps";
import { Divider } from "@/components/Divider";
import { LoadingScreen } from "@/components/LoadingScreen";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeComments } from "@/components/RecipeComments";
import { RecipeIngredients } from "@/components/RecipeIngredients";
import { AddIngredientsToListButton } from "@/components/ShoppingList/AddIngredientsToShoppingListButton";
import { RecipesContext } from "@/contexts/RecipesContext";
import { commonStyles } from "@/styles/commonStyles";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function DetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { recipes, isLoading, error } = useContext(RecipesContext);

  const recipe = recipes.find((item) => item.id === Number(id));
  const [activeTab, setActiveTab] = useState<
    "steps" | "ingredients" | "comments"
  >("steps");

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <Text style={commonStyles.text}>Error loading recipes: {error}</Text>
    );
  }

  if (!recipe) {
    router.replace("/");
    return null;
  }

  return (
    <ScrollView style={commonStyles.screen}>
      <RecipeCard
        title={recipe.name}
        cookingTime={recipe.cookingTime}
        image={recipe.image}
        recipeId={recipe.id}
        authorName={recipe.authorName}
      />
      <LikeButton recipe={recipe} />
      <Divider />
      <View style={commonStyles.profileTabs}>
        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "steps" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("steps")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "steps" && commonStyles.profileTabTextActive,
            ]}
          >
            Cooking
          </Text>
        </Pressable>

        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "ingredients" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("ingredients")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "ingredients" && commonStyles.profileTabTextActive,
            ]}
          >
            Ingredients
          </Text>
        </Pressable>

        <Pressable
          style={[
            commonStyles.profileTab,
            activeTab === "comments" && commonStyles.profileTabActive,
          ]}
          onPress={() => setActiveTab("comments")}
        >
          <Text
            style={[
              commonStyles.profileTabText,
              activeTab === "comments" && commonStyles.profileTabTextActive,
            ]}
          >
            Comments
          </Text>
        </Pressable>
      </View>
      {activeTab === "steps" && (
        <>
          <Text style={commonStyles.sectionTitle}>Cooking Steps</Text>
          <CookingSteps recipeSteps={recipe.steps} />
          <RemindMeButton recipeName={recipe.name} recipeId={recipe.id} />
        </>
      )}

      {activeTab === "ingredients" && (
        <>
          <Text style={commonStyles.sectionTitle}>Ingredients</Text>
          <RecipeIngredients recipeIngredients={recipe.ingredients} />
          <AddIngredientsToListButton recipeIngredients={recipe.ingredients} />
        </>
      )}

      {activeTab === "comments" && <RecipeComments recipeId={recipe.id} />}
      <Backbutton />
    </ScrollView>
  );
}
