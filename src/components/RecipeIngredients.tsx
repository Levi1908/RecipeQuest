import { commonStyles } from "@/styles/commonStyles";
import { RecipeIngredientsProps } from "@/types/types";
import {Text, View } from "react-native";
import { AddToShoppingListButton } from "./ShoppingList/AddToShoppingListButton";

export const RecipeIngredients = ({recipeIngredients}: RecipeIngredientsProps) =>
{
    return(
        <View style={{marginBottom:15}}>
            {recipeIngredients.map((item, index) => (
                <View key={index}>
                    <Text style={commonStyles.text}>
                        {item.name + " " + item.amount + " " + item.unit}
                    </Text>
                    <AddToShoppingListButton ingredient={item}/>
                </View>
            ))}
        </View>
    );
}