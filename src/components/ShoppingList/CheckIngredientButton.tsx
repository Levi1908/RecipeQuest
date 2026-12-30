import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { ShoppingListProps } from "@/types/types";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useContext } from "react";
import { Pressable } from "react-native";

export const CheckIngredientButton = (ingredient: ShoppingListProps) => {
  const { toggleCheckedIngredient } = useContext(ShoppingListContext);

  const isChecked = ingredient.ingredient.isChecked;

  return (
    <Pressable
      style={[
        commonStyles.checkIngredientButton,
        isChecked && commonStyles.checkIngredientButtonChecked,
      ]}
      onPress={() => toggleCheckedIngredient(ingredient.ingredient)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isChecked }}
    >
      {isChecked && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
    </Pressable>
  );
};
