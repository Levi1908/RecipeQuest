import React, { useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { AuthContext } from "@/contexts/AuthContext";

interface IFavouritesContext {
    favourites: number[];
    toggleFavourite: (recipeId: number) => Promise<void>;
}

export const FavouritesContext = React.createContext<IFavouritesContext>({
    favourites: [],
    toggleFavourite: async () => {}
});

export const FavouritesProvider = ({ children }: { children: React.ReactNode }) => {
    const [favourites, setFavourites] = useState<number[]>([]);
    const { session } = useContext(AuthContext);

    useEffect(() => {
        const getFavourites = async () => {
            if (!session) {
                setFavourites([]);
                return;
            }

            const { data, error } = await supabase
                .from("favourites")
                .select("recipe_id")
                .eq("user_id", session.user.id);

            if (error) {
                console.error("Could not load favourites:", error);
                return;
            }

            setFavourites(data.map(item => item.recipe_id));
        };

        getFavourites();
    }, [session]);

    // Add or remove a favourite
    const toggleFavourite = async (recipeId: number) => {
        if (!session) {
            throw new Error("You must be logged in.");
        }
        if (favourites.includes(recipeId)) {
            const { error } = await supabase
                .from("favourites")
                .delete()
                .eq("user_id", session.user.id)
                .eq("recipe_id", recipeId);

            if (error) throw error;

            setFavourites(current =>
                current.filter(id => id !== recipeId)
            );
        } else {
            const { error } = await supabase
                .from("favourites")
                .insert({
                    user_id: session.user.id,
                    recipe_id: recipeId
                });

            if (error) throw error;

            setFavourites(current => [...current, recipeId]);
        }
    };

    return (
        <FavouritesContext.Provider value={{
            favourites,
            toggleFavourite
        }}>
            {children}
        </FavouritesContext.Provider>
    );
};