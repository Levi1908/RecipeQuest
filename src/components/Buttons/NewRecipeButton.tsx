import { commonStyles } from "@/styles/commonStyles"
import { Link } from "expo-router";
import { Pressable, Text } from "react-native"

export const NewRecipeButton = () =>{
    return(
        <Link href={{
                pathname:"/recipes/newRecipe",
            }} asChild>
          <Pressable style={commonStyles.button}>
            <Text style={commonStyles.buttonText}>
              Add a new recipe
            </Text>
          </Pressable>
        </Link>
    );
}
