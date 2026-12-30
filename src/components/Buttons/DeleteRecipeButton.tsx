import { AuthContext } from "@/contexts/AuthContext";
import { RecipesContext } from "@/contexts/RecipesContext";
import { deleteRecipe } from "@/services/recipeService";
import { commonStyles } from "@/styles/commonStyles"
import { DeleteRecipeButtonProps } from "@/types/types";
import { useContext } from "react";
import { Alert, Pressable, Text} from "react-native"

export const DeleteRecipeButton = ({recipeId} : DeleteRecipeButtonProps) =>{
    const { session } = useContext(AuthContext);
    const {refreshRecipes} = useContext(RecipesContext)
    const handleDeleteRecipe = (recipeId: number) => {
    Alert.alert(
        "Delete recipe",
        "Are you sure you want to delete this recipe? This action cannot be undone.",
        [
            {
                text: "Cancel",
                style: "cancel"
            },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    try {
                        await deleteRecipe(recipeId, session!.user.id);
                        await refreshRecipes();
                    } catch (error) {
                        console.error("Could not delete recipe:", error);
                        Alert.alert("Error", "Could not delete this recipe.");
                    }
                }
            }
        ]
    );
};
    return(
            <Pressable
            style={commonStyles.secondaryButton}
            onPress={() => handleDeleteRecipe(recipeId)}
            >
                <Text style={commonStyles.secondaryButtonText}>
                    Delete recipe
                </Text>
            </Pressable>
    );
}

