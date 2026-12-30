import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

const webStorage = {
    getItem: async (key: string) => {
        if (typeof window === "undefined") return null;
        return window.localStorage.getItem(key);
    },

    setItem: async (key: string, value: string) => {
        if (typeof window !== "undefined") {
            window.localStorage.setItem(key, value);
        }
    },

    removeItem: async (key: string) => {
        if (typeof window !== "undefined") {
            window.localStorage.removeItem(key);
        }
    },
};

const authStorage = Platform.OS === "web" ? webStorage : AsyncStorage; 
// webstorage is for testing on pc not

export const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        storage: authStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});

// Ververs de login enkel als de app op de voorgrond staat
AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});

