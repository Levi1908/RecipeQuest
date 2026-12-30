import { createContext, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

interface IAuthContext {
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (
    email: string,
    password: string,
    username: string,
    displayName: string
  ) => Promise<string | null>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<IAuthContext>({
  session: null,
  loading: true,
  signIn: async () => null,
  signUp: async () => null,
  signOut: async () => {},
});

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
        console.error("Could not retrieve session:", error);
    }

    setSession(data.session);
    setLoading(false);
    });
    return () => {
      data.subscription.unsubscribe();
    };
    
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  };

  const signUp = async (
  email: string,
  password: string,
  username: string,
  displayName: string
) => {
  const { error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        username: username.trim().toLowerCase(),
        display_name: displayName.trim(),
      },
    },
  });

    if (error) return error.message;

    return null;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session: session, loading: loading, signIn: signIn, signUp: signUp, signOut: signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;