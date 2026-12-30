
import { RecipeIngredient } from "@/types/types";
import React, { useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "@/contexts/AuthContext";

interface IShoppingListContext {
    shoppingList: RecipeIngredient[];
    toggleIngredient: (ingredient: RecipeIngredient) => void;
    toggleCheckedIngredient: (ingredient: RecipeIngredient) => void;
    clearShoppingList: () => void;
    removeCheckedIngredients: () => void;
    addIngredients: (ingredients: RecipeIngredient[]) => void;
}

export const ShoppingListContext = React.createContext<IShoppingListContext>({
    shoppingList: [],
    toggleIngredient: () => {},
    toggleCheckedIngredient: () => {},
    clearShoppingList: () => {},
    removeCheckedIngredients: () => {},
    addIngredients: () => {},
});

export const ShoppingListProvider = ({ children }: { children: React.ReactNode }) => {
    const { session } = useContext(AuthContext);
    const userId = session?.user.id ?? null;

    const [shoppingList, setShoppingList] = useState<RecipeIngredient[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadedUserId, setLoadedUserId] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        const loadShoppingList = async () => {
            setIsLoaded(false);
            setLoadedUserId(null);
            setShoppingList([]);
            if (!userId) return;
            try {
                const savedList = await AsyncStorage.getItem(`shoppingList_${userId}`);
                if (!cancelled) {
                    setShoppingList(savedList ? JSON.parse(savedList) : []);
                    setLoadedUserId(userId);
                    setIsLoaded(true);
                }
            } catch (error) {
                console.error("Error loading shopping list:", error);
                if (!cancelled) {
                    setLoadedUserId(userId);
                    setIsLoaded(true);
                }
            }
        };
        loadShoppingList();
        return () => {
            cancelled = true;
        };
    }, [userId]);

    useEffect(() => {
        if (!userId || !isLoaded || loadedUserId !== userId) return;

        const saveShoppingList = async () => {
            try {
                await AsyncStorage.setItem(
                    `shoppingList_${userId}`,
                    JSON.stringify(shoppingList)
                );
            } catch (error) {
                console.error("Error saving shopping list:", error);
            }
        };

        saveShoppingList();
    }, [shoppingList, userId, isLoaded, loadedUserId]);

    const toggleIngredient = (ingredient: RecipeIngredient) => {
        setShoppingList(currentList => {
            if (currentList.some(item => item.name === ingredient.name)) {
                return currentList.filter(item => item.name !== ingredient.name);
            }
            return [...currentList, ingredient];
        });
    };

    const toggleCheckedIngredient = (selectedIngredient: RecipeIngredient) => {
        setShoppingList(currentList =>
            currentList.map(ingredient =>
                ingredient.name === selectedIngredient.name &&
                ingredient.amount === selectedIngredient.amount &&
                ingredient.unit === selectedIngredient.unit
                    ? { ...ingredient, isChecked: !ingredient.isChecked }
                    : ingredient
            )
        );
    };

    const clearShoppingList = () => {
        setShoppingList([]);
    };

    const removeCheckedIngredients = () => {
        setShoppingList(currentList =>
            currentList.filter(ingredient => !ingredient.isChecked)
        );
    };

    const addIngredients = (ingredients: RecipeIngredient[]) => {
        setShoppingList(currentList => {
            const newIngredients = ingredients.filter(ingredient =>
                !currentList.some(item => item.name === ingredient.name)
            );
            return [...currentList, ...newIngredients];
        });
    };

    return (
        <ShoppingListContext.Provider
            value={{
                shoppingList,
                toggleIngredient,
                toggleCheckedIngredient,
                clearShoppingList,
                removeCheckedIngredients,
                addIngredients
            }}
        >
            {children}
        </ShoppingListContext.Provider>
    );
};