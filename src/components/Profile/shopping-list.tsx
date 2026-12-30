import { View, Text, Pressable, FlatList } from "react-native";
import { commonStyles } from "../../styles/commonStyles";
import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { useCallback, useContext } from "react";
import { RemoveFromShoppingListButton } from "@/components/ShoppingList/RemoveFromShoppingListButton";
import ClearShoppingListButton from "@/components/ShoppingList/ClearShoppingListButton";
import { useFocusEffect } from "expo-router";
import { CheckIngredientButton } from "@/components/ShoppingList/CheckIngredientButton";

export default function ShoppingList() {
  const {shoppingList, removeCheckedIngredients} = useContext(ShoppingListContext);

  useFocusEffect(
    useCallback(() => {
        return () => {
            removeCheckedIngredients();
        };
    }, [])
  );
  if(shoppingList.length === 0)
  {
    return(
      <View style={[commonStyles.card, commonStyles.centered]}>
        <Text style={commonStyles.heading}>
          Shoppinglist
        </Text>
        <Text style={commonStyles.text}>No ingredients added to shopping list yet!</Text>
      </View>
      
    );
  }


  return (
    <View style={commonStyles.card}>
      <Text style={commonStyles.heading}>
        Shoppinglist
      </Text>
      {shoppingList.map((item) => (      
              <View style={commonStyles.row} key = {item.id + item.name}>
                <CheckIngredientButton ingredient={item}/>
                <Text style={commonStyles.shoppingListText}>
                  {item.name + " " + item.amount + " " + item.unit}
                </Text>
                <RemoveFromShoppingListButton ingredient={item}/>
              </View>
            ))}
        <ClearShoppingListButton/>
    </View>
  );
}