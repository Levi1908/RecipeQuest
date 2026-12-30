import { LoadingScreen } from "@/components/LoadingScreen";
import { RecipeCard } from "@/components/RecipeCard";
import { AuthContext } from "@/contexts/AuthContext";
import { RecipesContext } from "@/contexts/RecipesContext";
import { getLikedRecipeIds } from "@/services/recipeLikeService";
import { useFocusEffect } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { Text, View } from "react-native";
import { commonStyles } from "../../styles/commonStyles";

export default function MyLikes() {
  const { session } = useContext(AuthContext);
  const { recipes, isLoading, error } = useContext(RecipesContext);

  const [likedRecipeIds, setLikedRecipeIds] = useState<number[]>([]);
  const [isLoadingLikes, setIsLoadingLikes] = useState(true);
  const [likesError, setLikesError] = useState("");

  const userId = session?.user.id;

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const loadLikedRecipes = async () => {
        if (!userId) {
          setLikedRecipeIds([]);
          setIsLoadingLikes(false);
          return;
        }
        setIsLoadingLikes(true);
        setLikesError("");
        try {
          const ids = await getLikedRecipeIds(userId);

          if (isActive) {
            setLikedRecipeIds(ids);
          }
        } catch (error) {
          console.error("Error loading liked recipes:", error);
          if (isActive) {
            setLikesError("Could not load liked recipes.");
          }
        } finally {
          if (isActive) {
            setIsLoadingLikes(false);
          }
        }
      };
      loadLikedRecipes();
      return () => {
        isActive = false;
      };
    }, [userId]),
  );

  if (isLoading || isLoadingLikes) {
    return <LoadingScreen />;
  }
  if (error) {
    return (
      <Text style={commonStyles.text}>Error loading recipes: {error}</Text>
    );
  }
  if (likesError) {
    return <Text style={commonStyles.text}>{likesError}</Text>;
  }

  const likedRecipes = recipes.filter((recipe) =>
    likedRecipeIds.includes(recipe.id),
  );

  return (
    <View style={[commonStyles.card, commonStyles.centered]}>
      <Text style={commonStyles.heading}>My likes</Text>
      {likedRecipes.map((item) => (
        <View key={item.id}>
          <RecipeCard
            title={item.name}
            cookingTime={item.cookingTime}
            image={item.image}
            recipeId={item.id}
            authorName={item.authorName}
          />
        </View>
      ))}
    </View>
  );
}
