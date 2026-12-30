import { supabase } from "@/lib/supabase";
import { Recipe, RecipeRow } from "@/types/types";

export const getRecipes = async (): Promise<Recipe[]> => {
  const { data, error } = await supabase.from("recipes").select(`
            *,
            recipe_ingredients (*),
            recipe_steps (*)
        `);
  if (error) {
    console.error("Error fetching recipes:", error);
    throw error;
  }
  const recipeRows = data as RecipeRow[];
  const userIds = [...new Set(recipeRows.map((recipe) => recipe.user_id))];
  const { data: profiles, error: profileError } = await supabase
    .from("profiles")
    .select("id, display_name, username")
    .in("id", userIds);

  if (profileError) {
    console.error("Error fetching recipe authors:", profileError);
    throw profileError;
  }
  const authorMap = new Map(
    profiles.map((profile) => [
      profile.id,
      profile.display_name?.trim() ||
        profile.username?.trim() ||
        "Unknown author",
    ]),
  );
  return recipeRows.map((row) => ({
    ...convertRecipe(row),
    authorName: authorMap.get(row.user_id) ?? "Unknown author",
  }));
};

export const convertRecipe = (row: RecipeRow): Recipe => {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    image: row.image_url ?? "",
    description: row.description ?? "",
    cookingTime: row.cooking_time ?? 0,
    servings: row.servings ?? 1,
    category: row.category ?? "",

    ingredients: row.recipe_ingredients.map((ingredient) => ({
      id: ingredient.id,
      name: ingredient.name,
      amount: ingredient.amount ?? 0,
      unit: ingredient.unit ?? "",
      isChecked: false,
    })),

    steps: row.recipe_steps
      .sort((a, b) => a.step_number - b.step_number)
      .map((step) => step.instruction),
  };
};

export const updateRecipe = async (
  recipeId: number,
  name: string,
  description: string,
  cookingTime: number,
  servings: number,
  category: string,
  imageUrl: string,
  ingredients: { name: string; amount: number; unit: string }[],
  steps: string[],
): Promise<void> => {
  const { error } = await supabase.rpc("update_recipe", {
    p_recipe_id: recipeId,
    p_name: name,
    p_description: description,
    p_cooking_time: cookingTime,
    p_servings: servings,
    p_category: category,
    p_image_url: imageUrl,
    p_ingredients: ingredients,
    p_steps: steps,
  });

  if (error) {
    console.error("Error updating recipe:", error);
    throw error;
  }
};

export const deleteRecipe = async (
  recipeId: number,
  userId: string,
): Promise<void> => {
  const { data: recipe, error: fetchError } = await supabase
    .from("recipes")
    .select("image_url")
    .eq("id", recipeId)
    .eq("user_id", userId)
    .single();

  if (fetchError) {
    console.error("Error retrieving recipe image:", fetchError);
    throw fetchError;
  }

  const imageUrl = recipe.image_url;

  if (imageUrl) {
    const imagePath = imageUrl.split("/recipe-images/")[1];

    if (imagePath) {
      const { data: removedFiles, error: storageError } = await supabase.storage
        .from("recipe-images")
        .remove([imagePath]);

      if (storageError) {
        console.error("Storage deletion error:", storageError);
        throw storageError;
      }

      if (!removedFiles || removedFiles.length === 0) {
        console.error("No image was removed from Storage!");
      }

      if (storageError) {
        console.error("Error deleting recipe image:", storageError);
        throw storageError;
      }
    }
  }

  const { data, error } = await supabase
    .from("recipes")
    .delete()
    .eq("id", recipeId)
    .eq("user_id", userId)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Error deleting recipe:", error);
    throw error;
  }

  if (!data) {
    throw new Error(
      "Recipe not found or you do not have permission to delete it.",
    );
  }
};
