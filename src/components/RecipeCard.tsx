import { commonStyles } from "@/styles/commonStyles";
import { RecipeCardProps } from "@/types/types";
import { Link } from "expo-router";
import { View, Image, Text, Pressable } from "react-native";
import { FavouriteButton } from "./Buttons/FavouriteButton";

export const RecipeCard = ({title, cookingTime, image, recipeId}: RecipeCardProps) => 
{
    return(
        <View style={{position: "relative"}}>
            <Link href={{
                pathname:"/recipes/[id]",
                params: {id: recipeId}
            }} asChild>
                <Pressable>
                    <View style={commonStyles.card}>
                        <Image source={{uri: image}} style={commonStyles.imageCard}/>
                        <Text style={commonStyles.sectionTitle}>{title}</Text>
                        <Text style={commonStyles.text}>{cookingTime} minutes</Text>
                    </View>
                </Pressable>
            </Link>
            <FavouriteButton recipeId={recipeId}/>
        </View>
    );
}