import { View, Text} from "react-native";
import { commonStyles } from "../../styles/commonStyles";
import { FavouritesContext } from "@/contexts/FavouritesContext";
import { useContext } from "react";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipesContext } from "@/contexts/RecipesContext";
import { LoadingScreen } from "@/components/LoadingScreen";

export default function Favourites() {
  const {favourites} = useContext(FavouritesContext);
  const { recipes, isLoading, error } = useContext(RecipesContext);
  
  if (isLoading) {
    return (
      <LoadingScreen/>
    );
  }
  if(error)
  {
    return <Text style={commonStyles.text}>Error loading recipes: {error}</Text>;
  }

  const favouriteRecipes = recipes.filter(recipe =>
      favourites.includes(recipe.id)
);
  return (
    <View style={[commonStyles.card, commonStyles.centered]}>
      <Text style={commonStyles.heading}>
        Favorieten
      </Text>
      {favouriteRecipes.map((item, index) => (
        <View key={item.id}>
          <RecipeCard 
            title={item.name} 
            cookingTime={item.cookingTime} 
            image={item.image} 
            recipeId={item.id}/>
        </View>
      ))}
    </View>
  );
}