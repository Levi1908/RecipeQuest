import { View, Text, FlatList } from "react-native";
import { useContext, useMemo, useState } from "react";
import { commonStyles } from "@/styles/commonStyles";
import { RecipesContext } from "@/contexts/RecipesContext";
import { RecipeCard } from "@/components/RecipeCard";
import { LoadingScreen } from "@/components/LoadingScreen";
import { NewRecipeButton } from "@/components/Buttons/NewRecipeButton";
import { SearchBar } from "@/components/Search/SearchBar";
import { RecipeFilters } from "@/components/Search/RecipeFilters";
import { Divider } from "@/components/Divider";
import { RECIPE_CATEGORIES } from "@/constants/categories";

export default function RecipesScreen() {
  const { recipes, isLoading, error } = useContext(RecipesContext);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [maxCookingTime, setMaxCookingTime] = useState(120);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesName = recipe.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === null ||
        recipe.category === selectedCategory;
      const matchesCookingTime = recipe.cookingTime <= maxCookingTime;

      return matchesName && matchesCategory && matchesCookingTime;
    });
  }, [recipes, search, selectedCategory, maxCookingTime]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <Text style={commonStyles.text}>
        Error loading recipes: {error}
      </Text>
    );
  }

  return (
    <View style={commonStyles.screen}>
      <FlatList
        ListHeaderComponent={
          <>
          <Text style={commonStyles.heading}>
            Recepten
          </Text>
            <NewRecipeButton />
            <Divider />

            <Text style={commonStyles.sectionTitle}>
              Search
            </Text>

            <SearchBar
              search={search}
              onSearchChange={setSearch}
            />

            <RecipeFilters
              categories={RECIPE_CATEGORIES}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              maxCookingTime={maxCookingTime}
              onCookingTimeChange={setMaxCookingTime}
              onClearFilters={() => {
                setSelectedCategory(null);
                setMaxCookingTime(120);
              }}
            />

            <Divider />
          </>
        }
        data={filteredRecipes}
        renderItem={({ item }) => (
          <RecipeCard
            title={item.name}
            cookingTime={item.cookingTime}
            image={item.image}
            recipeId={item.id}
          />
        )}
        keyExtractor={recipe => recipe.id.toString()}
        ListEmptyComponent={
          <Text style={commonStyles.text}>
            No recipes found.
          </Text>
        }
      />

      <View style={commonStyles.footer} />
    </View>
  );
}