import { View, Text } from "react-native";
import { commonStyles } from "../../styles/commonStyles";
import { useContext } from "react";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipesContext } from "@/contexts/RecipesContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import { AuthContext } from "@/contexts/AuthContext";
import { DeleteRecipeButton } from "../Buttons/DeleteRecipeButton";
import { EditRecipeButton } from "../Buttons/EditRecipeButton";

export default function MyRecipes() {
  const { recipes, isLoading, error} = useContext(RecipesContext);
  const { session } = useContext(AuthContext);
  if (isLoading) {
    return (
      <LoadingScreen/>
    );
  }
  if(error)
  {
    return <Text style={commonStyles.text}>Error loading recipes: {error}</Text>;
  }

  const myRecipes = recipes.filter(
    recipe => recipe.userId === session?.user.id
    );
  
  return (
    <View style={[commonStyles.card, commonStyles.centered]}>
      <Text style={commonStyles.heading}>
        My Recipes
      </Text>
      {myRecipes.map((item) => (
        <View key={item.id}>
          <RecipeCard 
            title={item.name} 
            cookingTime={item.cookingTime} 
            image={item.image} 
            recipeId={item.id}/>
          <EditRecipeButton recipeId={item.id}/>
          <DeleteRecipeButton recipeId={item.id}/>
        </View>
      ))}
    </View>
  );
}