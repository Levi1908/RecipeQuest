import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { RecipeIngredientsProps } from "@/types/types";
import { useContext } from "react";
import { Pressable, Text } from "react-native";



export const AddIngredientsToListButton = ({recipeIngredients}: RecipeIngredientsProps) =>{
    const {addIngredients} = useContext(ShoppingListContext);
    
    return(
        <Pressable style={commonStyles.button}
            onPress={() => addIngredients(recipeIngredients)}>
            <Text style={commonStyles.buttonText}>Add To Shoppinglist</Text>
        </Pressable>
    );
}