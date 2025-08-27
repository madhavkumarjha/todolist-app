import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "@/components/firebase/firebaseConfig";

type AuthContextType = {
  user: User | null;
  token: string | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    console.log("🔐 Auth state changed:", currentUser?.email || "No user");

    try {
      if (currentUser) {
        const idToken = await currentUser.getIdToken();
        setUser(currentUser);
        setToken(idToken);
        await AsyncStorage.setItem("userToken", idToken);
        console.log("✅ User authenticated and token saved");
      } else {
        setUser(null);
        setToken(null);
        await AsyncStorage.removeItem("userToken");
        console.log("🚪 User logged out and token removed");
      }
    } catch (error) {
      console.error("❌ Auth error:", error);
      setUser(null);
      setToken(null);
      await AsyncStorage.removeItem("userToken");
    } finally {
      // 👇 only set loading to false AFTER Firebase finishes check
      setLoading(false);
    }
  });

  return unsubscribe;
}, []);


  return (
    <AuthContext.Provider value={{ user, token, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};