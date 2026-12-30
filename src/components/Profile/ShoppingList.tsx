import { CheckIngredientButton } from "@/components/ShoppingList/CheckIngredientButton";
import ClearShoppingListButton from "@/components/ShoppingList/ClearShoppingListButton";
import { RemoveFromShoppingListButton } from "@/components/ShoppingList/RemoveFromShoppingListButton";
import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { useFocusEffect } from "expo-router";
import { useCallback, useContext } from "react";
import { Text, View } from "react-native";
import { commonStyles } from "../../styles/commonStyles";

export default function ShoppingList() {
  const { shoppingList, removeCheckedIngredients } =
    useContext(ShoppingListContext);
  useFocusEffect(
    useCallback(() => {
      return () => {
        removeCheckedIngredients();
      };
    }, [removeCheckedIngredients]),
  );
  if (shoppingList.length === 0) {
    return (
      <View style={[commonStyles.card, commonStyles.centered]}>
        <Text style={commonStyles.heading}>Shopping List</Text>
        <Text style={commonStyles.text}>
          No ingredients added to your shopping list yet!
        </Text>
      </View>
    );
  }

  return (
    <View style={commonStyles.card}>
      <Text style={commonStyles.heading}>Shopping List</Text>
      <View style={commonStyles.shoppingList}>
        {shoppingList.map((item) => (
          <View style={commonStyles.shoppingListItem} key={item.id + item.name}>
            <CheckIngredientButton ingredient={item} />
            <View style={commonStyles.shoppingListInfo}>
              <Text
                style={[
                  commonStyles.shoppingListText,
                  item.isChecked && commonStyles.shoppingListTextChecked,
                ]}
              >
                {item.name}
              </Text>
              <Text style={commonStyles.shoppingListAmount}>
                {item.amount} {item.unit}
              </Text>
            </View>
            <RemoveFromShoppingListButton ingredient={item} />
          </View>
        ))}
      </View>
      <ClearShoppingListButton />
    </View>
  );
}
