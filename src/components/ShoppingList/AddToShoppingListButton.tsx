import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { ShoppingListProps } from "@/types/types";
import Ionicons from "@expo/vector-icons/Ionicons"
import { useContext } from "react";
import { Pressable } from "react-native"

export const AddToShoppingListButton = (ingredient: ShoppingListProps) =>{
    const { shoppingList, toggleIngredient } = useContext(ShoppingListContext);
    const isInList = shoppingList.some(item => item.name === ingredient.ingredient.name);

    return(
    <Pressable style={commonStyles.shoppingListButton}
        onPress={() => toggleIngredient(ingredient.ingredient)}>
        {isInList ? 
        <Ionicons name="add-circle" size={20}/>
        :
        <Ionicons name="add-circle-outline" size={20}/>
        }
    </Pressable>
    );
}