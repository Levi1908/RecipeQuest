import { Text, Switch, ScrollView, View } from "react-native";
import { RecipeCard } from "@/components/RecipeCard";
import { router, useLocalSearchParams } from "expo-router";
import { commonStyles } from "@/styles/commonStyles";
import { useContext, useState } from "react";
import { CookingSteps } from "@/components/CookingSteps";
import { RecipeIngredients } from "@/components/RecipeIngredients";
import { Backbutton } from "@/components/Buttons/BackButton";
import { AddIngredientsToListButton } from "@/components/ShoppingList/AddIngredientsToShoppingListButton";
import { RecipesContext } from "@/contexts/RecipesContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import { RemindMeButton } from "@/components/Buttons/RemindMeButton";
import { Divider } from "@/components/Divider";
import { Pressable } from "react-native";
import { LikeButton } from "@/components/Buttons/LikeButton";
import { RecipeComments } from "@/components/RecipeComments";

export default function DetailPage() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { recipes, isLoading, error } = useContext(RecipesContext);

    const recipe = recipes.find(
        item => item.id === Number(id)
    );
    const [activeTab, setActiveTab] = useState<"steps" | "ingredients" | "comments">("steps");

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (error) {
        return <Text style={commonStyles.text}>
            Error loading recipes: {error}
        </Text>;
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
        recipeId={recipe.id} />
        <LikeButton recipe={recipe}/>
        <Divider/>
        <View style={commonStyles.profileTabs}>
            <Pressable style={[ commonStyles.profileTab,
                activeTab === "steps" && commonStyles.profileTabActive,]}
                onPress={() => setActiveTab("steps")}>
                <Text style={[ commonStyles.profileTabText,
                    activeTab === "steps" && commonStyles.profileTabTextActive,]}
                    >
                    Cooking
                </Text>
            </Pressable>

            <Pressable style={[ commonStyles.profileTab,
                activeTab === "ingredients" && commonStyles.profileTabActive,]}
                onPress={() => setActiveTab("ingredients")}
            >
                <Text style={[commonStyles.profileTabText,
                    activeTab === "ingredients" && commonStyles.profileTabTextActive,]}
                    >
                    Ingredients
                </Text>
            </Pressable>

            <Pressable style={[commonStyles.profileTab,
                activeTab === "comments" && commonStyles.profileTabActive,]}
                onPress={() => setActiveTab("comments")}
            >
                <Text style={[commonStyles.profileTabText,
                    activeTab === "comments" && commonStyles.profileTabTextActive,]}
                >
                    Comments
                </Text>
            </Pressable>
        </View>
        {activeTab === "steps" && (
            <>
                <Text style={commonStyles.sectionTitle}>Cooking Steps</Text>
                <CookingSteps recipeSteps={recipe.steps} />
                <RemindMeButton recipeName={recipe.name} recipeId={recipe.id}/>
            </>
        )}

        {activeTab === "ingredients" && (
            <>
                <Text style={commonStyles.sectionTitle}>Ingredients</Text>
                <RecipeIngredients recipeIngredients={recipe.ingredients} />
                <AddIngredientsToListButton recipeIngredients={recipe.ingredients} />
            </>
        )}

        {activeTab === "comments" && (
            <RecipeComments recipeId={recipe.id} />
        )}
        <Backbutton/>
    </ScrollView>
  );
}