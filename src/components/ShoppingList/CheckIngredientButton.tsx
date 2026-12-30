import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { ShoppingListProps } from "@/types/types";
import Ionicons from "@expo/vector-icons/Ionicons"
import { useContext } from "react";
import { Pressable } from "react-native"

export const CheckIngredientButton = (ingredient: ShoppingListProps) =>{
    const { shoppingList, toggleCheckedIngredient } = useContext(ShoppingListContext);
    const isChecked = ingredient.ingredient.isChecked;

    return(
    <Pressable style={commonStyles.checkItemButton}
        onPress={() => toggleCheckedIngredient(ingredient.ingredient)}>
        {isChecked ? 
        <Ionicons name="checkbox" size={20}/>
        :
        <Ionicons name="square-outline" size={20}/>
        }
    </Pressable>
    );
}