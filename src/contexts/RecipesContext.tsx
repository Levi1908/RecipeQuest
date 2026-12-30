import { getRecipes } from "@/services/recipeService";
import { Recipe } from "@/types/types";
import React, { useCallback, useEffect, useState } from "react";

interface IRecipesContext {
    recipes: Recipe[];
    isLoading: boolean;
    error: string | null;
    refreshRecipes: () => Promise<void>;
    addRecipe:(recipe: Recipe) => void;
}

export const RecipesContext = React.createContext<IRecipesContext>({
    recipes: [],
    isLoading: true,
    error: null,
    refreshRecipes: async () => {},
    addRecipe: (recipe: Recipe) => {},
});

export const RecipesProvider = ({ children }: { children: React.ReactNode }) => {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const addRecipe = (recipe: Recipe) => {
        if (recipe) {
            setRecipes([...recipes, recipe]);
        }
    }
    const refreshRecipes = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getRecipes();
            setRecipes(data);
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("Something went wrong while fetching recipes.");
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshRecipes();
    }, [refreshRecipes]);

    return (
        <RecipesContext.Provider
            value={{ recipes, isLoading, error, refreshRecipes, addRecipe }}
        >
            {children}
        </RecipesContext.Provider>
    );
};