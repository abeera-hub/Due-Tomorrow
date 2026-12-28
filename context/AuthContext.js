import { createContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const AuthContext = createContext(null);

function toUser(session) {
  if (!session?.user) return null;
  const { id, email, user_metadata } = session.user;
  return { id, email, name: user_metadata?.name || email.split("@")[0] };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setUser(toUser(data.session)))
      .finally(() => setChecking(false));

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(toUser(session));
    });

    return () => data.subscription.unsubscribe();
  }, []);

  async function signIn(email, password) {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) throw error;
  }

  // returns false if Supabase is waiting for email confirmation
  async function signUp(name, email, password) {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: { data: { name: name.trim() } },
    });
    if (error) throw error;
    return Boolean(data.session);
  }

  async function signOut() {
    await supabase.auth.signOut({ scope: "local" });
  }

  return (
    <AuthContext.Provider value={{ user, checking, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}