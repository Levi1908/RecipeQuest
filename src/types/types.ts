export interface RecipeCardProps {
  title: string;
  cookingTime: number;
  image: string;
  recipeId: number;
};

export interface RecipeIngredient {
  id: number;
  name: string;
  amount: number;
  unit: string;
  isChecked: boolean;
}

export interface Recipe {
  id: number;
  userId: string;
  name: string;
  image: string;
  description: string;
  cookingTime: number;
  servings: number;
  category: string;
  steps: string[];
  ingredients: RecipeIngredient[];
}

export interface FavouriteButtonProps{
  recipeId: number,
}
export interface LikeButtonProps{
  recipe: Recipe,
}
export interface DeleteRecipeButtonProps{
  recipeId: number,
}
export interface ShoppingListProps{
  ingredient: RecipeIngredient,
}

export interface CookingStepsProps {
  recipeSteps: string[];
}

export interface RecipeIngredientsProps {
  recipeIngredients: RecipeIngredient[];
}

export interface User {
    id: number;
    name: string;
    email: string;
}

//SUPABASE TYPES

export interface RecipeIngredientRow {
  id: number;
  recipe_id: number;
  name: string;
  amount: number | null;
  unit: string | null;
}

export interface RecipeStepRow {
  id: number;
  recipe_id: number;
  step_number: number;
  instruction: string;
}

export interface RecipeRow {
  id: number;
  user_id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  cooking_time: number | null;
  servings: number | null;
  category: string | null;
  recipe_ingredients: RecipeIngredientRow[];
  recipe_steps: RecipeStepRow[];
}

export interface UploadedImage{
  filePath: string,
  publicUrl: string,
}