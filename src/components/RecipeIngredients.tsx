import { commonStyles } from "@/styles/commonStyles";
import { RecipeIngredientsProps } from "@/types/types";
import { Text, View } from "react-native";
import { AddToShoppingListButton } from "./ShoppingList/AddToShoppingListButton";

export const RecipeIngredients = ({
  recipeIngredients,
}: RecipeIngredientsProps) => {
  return (
    <View style={commonStyles.ingredientList}>
      {recipeIngredients.map((item, index) => (
        <View key={item.id} style={commonStyles.ingredientItem}>
          <View style={commonStyles.ingredientInfo}>
            <Text style={commonStyles.ingredientName}>{item.name}</Text>
            <Text style={commonStyles.text}>
              {item.amount} {item.unit}
            </Text>
          </View>
          <AddToShoppingListButton ingredient={item} />
        </View>
      ))}
    </View>
  );
};
