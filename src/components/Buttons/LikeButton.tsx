import { AuthContext } from "@/contexts/AuthContext";
import { getRecipeLikes, likeRecipe, unlikeRecipe } from "@/services/recipeLikeService";
import { commonStyles } from "@/styles/commonStyles";
import { LikeButtonProps } from "@/types/types";
import { useContext, useEffect, useState } from "react";
import { Pressable, View, Text } from "react-native";

export const LikeButton = ({recipe}:LikeButtonProps) =>{
    const [likeCount, setLikeCount] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    const [isLikeLoading, setIsLikeLoading] = useState(false);
    
    const { session } = useContext(AuthContext);

    useEffect(() => {
        if (!recipe || !session?.user.id) return;

        let isActive = true;

        const loadLikes = async () => {
            try {
                const result = await getRecipeLikes(
                    recipe.id,
                    session.user.id
                );

                if (isActive) {
                    setLikeCount(result.count);
                    setIsLiked(result.isLiked);
                }
            } catch (error) {
                console.error("Could not load likes:", error);
            }
        };

        loadLikes();

        return () => {
            isActive = false;
        };
    }, [recipe?.id, session?.user.id]);

    return(
        <View style={commonStyles.row}>
            <Pressable
            style={commonStyles.secondaryButton}
            disabled={isLikeLoading}
            onPress={async () => {
                if (!session?.user.id) return;

                setIsLikeLoading(true);

                try {
                    if (isLiked) {
                        await unlikeRecipe(recipe.id, session.user.id);
                        setIsLiked(false);
                        setLikeCount(current => current - 1);
                    } else {
                        await likeRecipe(recipe.id, session.user.id);
                        setIsLiked(true);
                        setLikeCount(current => current + 1);
                    }
                } catch (error) {
                    console.error("Could not update like:", error);
                } finally {
                    setIsLikeLoading(false);
                }
            }}
            >
                <Text style={commonStyles.secondaryButtonText}>
                    {isLiked ? "♥ Liked" : "♡ Like"}
                </Text>
            </Pressable>

            <Text style={commonStyles.text}>
                {likeCount} {likeCount === 1 ? "like" : "likes"}
            </Text>
        </View>
    );
}