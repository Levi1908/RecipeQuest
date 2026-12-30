import { Recipe } from "@/types/types";

export const getRandomRecipes = (recipes:Recipe[], amount: number = 3): Recipe[] => {

    const shuffledRecipes = [...recipes];

    for (let i = shuffledRecipes.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffledRecipes[i], shuffledRecipes[randomIndex]] =
            [shuffledRecipes[randomIndex], shuffledRecipes[i]];
    }

    return shuffledRecipes.slice(0, amount);
};