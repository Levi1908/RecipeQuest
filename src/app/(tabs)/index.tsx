import { View, Text, Pressable, FlatList } from "react-native";
import { commonStyles } from "../../styles/commonStyles";
import { RecipeCard } from "@/components/RecipeCard";
import { Link } from "expo-router";
import { getRandomRecipes } from "@/components/RandomRecipes";
import { useContext } from "react";
import { RecipesContext } from "@/contexts/RecipesContext";
import { LoadingScreen } from "@/components/LoadingScreen";

export default function HomeScreen() {
  const { recipes, isLoading, error } = useContext(RecipesContext);
  const recipesArr = getRandomRecipes(recipes, 3);
  if (isLoading) {
    return (
      <LoadingScreen/>
    );
  }
  if(error)
  {
    return <Text style={commonStyles.text}>Error loading recipes: {error}</Text>;
  }
  return (
    <View style={commonStyles.screen}>
      <FlatList
        ListHeaderComponent={
          <View>
            <Text style={commonStyles.heading}>
              Ontdek nieuwe recepten!
            </Text>
            

            <View style={commonStyles.card}>
              <Text style={commonStyles.sectionTitle}>
                Discover recipes
              </Text>

              <Text style={commonStyles.text}>
                Find something delicious to cook today.
              </Text>

              <Link href="/recipes" asChild>
                <Pressable style={commonStyles.button}>
                  <Text style={commonStyles.buttonText}>
                    Explore recipes
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        }
        data={recipesArr}
        renderItem={({item}) => 
        <RecipeCard 
          title={item.name} 
          cookingTime={item.cookingTime} 
          image={item.image} 
          recipeId={item.id}/>}
        keyExtractor={recipe => recipe.id.toString()}
      />
      <View style={commonStyles.footer}></View>
    </View>
  );
}