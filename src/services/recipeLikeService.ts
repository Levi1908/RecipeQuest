import { supabase } from "@/lib/supabase";

export interface RecipeLike {
  id: number;
  recipe_id: number;
  user_id: string;
  created_at: string;
}

export const getRecipeLikes = async (recipeId: number, userId: string) => {
  const { data, error, count } = await supabase
    .from("recipe_likes")
    .select("user_id", { count: "exact" })
    .eq("recipe_id", recipeId);

  if (error) {
    console.error("Error fetching recipe likes:", error);
    throw error;
  }

  return {
    count: count ?? 0,
    isLiked: data.some((like) => like.user_id === userId),
  };
};
export const getLikedRecipeIds = async (userId: string): Promise<number[]> => {
  const { data, error } = await supabase
    .from("recipe_likes")
    .select("recipe_id")
    .eq("user_id", userId);

  if (error) {
    console.error("Error fetching liked recipes:", error);
    throw error;
  }

  return data.map((like) => like.recipe_id);
};

export const likeRecipe = async (
  recipeId: number,
  userId: string,
): Promise<void> => {
  const { error } = await supabase.from("recipe_likes").insert({
    recipe_id: recipeId,
    user_id: userId,
  });

  if (error) {
    console.error("Error liking recipe:", error);
    throw error;
  }
};

export const unlikeRecipe = async (
  recipeId: number,
  userId: string,
): Promise<void> => {
  const { error } = await supabase
    .from("recipe_likes")
    .delete()
    .eq("recipe_id", recipeId)
    .eq("user_id", userId);

  if (error) {
    console.error("Error unliking recipe:", error);
    throw error;
  }
};
