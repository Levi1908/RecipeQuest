
import { supabase } from "@/lib/supabase";

export interface RecipeComment {
    id: number;
    recipe_id: number;
    user_id: string;
    author_name: string;
    content: string;
    created_at: string;
}

export const getRecipeComments = async (recipeId: number): Promise<RecipeComment[]> => {
    const { data, error } = await supabase
        .from("recipe_comments")
        .select(`
            *,
            profiles (
                display_name,
                username
            )
        `)
        .eq("recipe_id", recipeId)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching comments:", error);
        throw error;
    }

    return (data ?? []).map(comment => ({
        ...comment,
        author_name: comment.profiles?.display_name || comment.profiles?.username || "User",
    }));
};

export const addRecipeComment = async (
    recipeId: number,
    userId: string,
    authorName: string,
    content: string
): Promise<void> => {
    const { error } = await supabase
        .from("recipe_comments")
        .insert({
            recipe_id: recipeId,
            user_id: userId,
            author_name: authorName,
            content: content.trim(),
        });

    if (error) {
        console.error("Error adding comment:", error);
        throw error;
    }
};

export const deleteRecipeComment = async (
    commentId: number,
    userId: string
): Promise<void> => {
    const { error } = await supabase
        .from("recipe_comments")
        .delete()
        .eq("id", commentId)
        .eq("user_id", userId);

    if (error) {
        console.error("Error deleting comment:", error);
        throw error;
    }
};
