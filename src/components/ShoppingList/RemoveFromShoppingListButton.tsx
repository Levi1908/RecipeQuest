import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { ShoppingListProps } from "@/types/types";
import Ionicons from "@expo/vector-icons/Ionicons"
import { useContext } from "react";
import { Pressable } from "react-native"

export const RemoveFromShoppingListButton = (ingredient: ShoppingListProps) =>{
    const { shoppingList, toggleIngredient } = useContext(ShoppingListContext);

    return(
    <Pressable style={commonStyles.shoppingListButton}
        onPress={() => toggleIngredient(ingredient.ingredient)}>
        <Ionicons name="close" size={20}/>
    </Pressable>
    );
}