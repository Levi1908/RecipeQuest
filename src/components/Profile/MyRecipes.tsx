import { LoadingScreen } from "@/components/LoadingScreen";
import { RecipeCard } from "@/components/RecipeCard";
import { AuthContext } from "@/contexts/AuthContext";
import { RecipesContext } from "@/contexts/RecipesContext";
import { useContext } from "react";
import { Text, View } from "react-native";
import { commonStyles } from "../../styles/commonStyles";
import { DeleteRecipeButton } from "../Buttons/DeleteRecipeButton";
import { EditRecipeButton } from "../Buttons/EditRecipeButton";

export default function MyRecipes() {
  const { recipes, isLoading, error } = useContext(RecipesContext);
  const { session } = useContext(AuthContext);
  if (isLoading) {
    return <LoadingScreen />;
  }
  if (error) {
    return (
      <Text style={commonStyles.text}>Error loading recipes: {error}</Text>
    );
  }

  const myRecipes = recipes.filter(
    (recipe) => recipe.userId === session?.user.id,
  );

  return (
    <View style={[commonStyles.card, commonStyles.centered]}>
      <Text style={commonStyles.heading}>My Recipes</Text>
      {myRecipes.map((item) => (
        <View key={item.id}>
          <RecipeCard
            title={item.name}
            cookingTime={item.cookingTime}
            image={item.image}
            recipeId={item.id}
            authorName={item.authorName}
          />
          <EditRecipeButton recipeId={item.id} />
          <DeleteRecipeButton recipeId={item.id} />
        </View>
      ))}
    </View>
  );
}
