
import { createContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

export const AuthContext = createContext(null);

const KEY = "session";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const savedUser = await SecureStore.getItemAsync(KEY);

        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        setUser(null);
      } finally {
        setChecking(false);
      }
    }

    checkSession();
  }, []);

  async function signIn(email) {
    const newUser = {
      name: email.trim().split("@")[0],
      email: email.trim().toLowerCase(),
    };

    await SecureStore.setItemAsync(KEY, JSON.stringify(newUser));
    setUser(newUser);
  }

  async function signUp(name, email) {
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    };

    await SecureStore.setItemAsync(KEY, JSON.stringify(newUser));
    setUser(newUser);
  }

  async function signOut() {
    await SecureStore.deleteItemAsync(KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, checking, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
