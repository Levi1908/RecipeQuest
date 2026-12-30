import { commonStyles } from "@/styles/commonStyles"
import { DeleteRecipeButtonProps } from "@/types/types";
import { router } from "expo-router";
import { Pressable, Text} from "react-native"

export const EditRecipeButton = ({recipeId} : DeleteRecipeButtonProps) =>{
    return(
            <Pressable
                style={commonStyles.secondaryButton}
                onPress={() => router.push(`/recipes/edit/${recipeId}`)}
            >
                <Text style={commonStyles.secondaryButtonText}>
                    Edit recipe
                </Text>
            </Pressable>
    );
}

