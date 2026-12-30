import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { ShoppingListProps } from "@/types/types";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { Pressable, Text } from "react-native";

export const AddToShoppingListButton = (ingredient: ShoppingListProps) => {
  const { shoppingList, toggleIngredient } = useContext(ShoppingListContext);

  const isInList = shoppingList.includes(ingredient.ingredient);

  return (
    <Pressable
      style={[
        commonStyles.shoppingListButton,
        isInList && commonStyles.shoppingListButtonAdded,
      ]}
      onPress={() => toggleIngredient(ingredient.ingredient)}
    >
      <Ionicons
        name={isInList ? "checkmark" : "add"}
        size={18}
        color={isInList ? "#FFFFFF" : "#244B3C"}
      />
      <Text
        style={[
          commonStyles.shoppingListButtonText,
          isInList && commonStyles.shoppingListButtonTextAdded,
        ]}
      >
        {isInList ? "Added" : "Add"}
      </Text>
    </Pressable>
  );
};
