import { ShoppingListContext } from "@/contexts/ShoppingListContext";
import { commonStyles } from "@/styles/commonStyles";
import { useContext } from "react";
import { Pressable, Text } from "react-native";



export default function ClearShoppingListButton() {
    const {clearShoppingList} = useContext(ShoppingListContext);
    
    return(
        <Pressable style={[commonStyles.button, {marginBottom: "10"}]}
          onPress={() => clearShoppingList()}>
          <Text style={commonStyles.buttonText}>Clear Shoppinglist</Text>
        </Pressable>
    );
}