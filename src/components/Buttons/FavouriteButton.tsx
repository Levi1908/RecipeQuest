import { FavouritesContext } from "@/contexts/FavouritesContext";
import { commonStyles } from "@/styles/commonStyles"
import { FavouriteButtonProps } from "@/types/types";
import Ionicons from "@expo/vector-icons/Ionicons"
import { useContext } from "react";
import { Pressable } from "react-native"

export const FavouriteButton = (recipe: FavouriteButtonProps) =>{
    const { favourites, toggleFavourite } = useContext(FavouritesContext);
    const isFavourite = favourites.includes(recipe.recipeId);

    return(
    <Pressable style={commonStyles.favouriteButton}
        onPress={() => toggleFavourite(recipe.recipeId)}>
        {isFavourite ? 
        <Ionicons name="heart" size={40}/>
        :
        <Ionicons name="heart-outline" size={40}/>
        }
    </Pressable>
    );
}