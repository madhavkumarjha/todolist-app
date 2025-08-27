import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { auth } from "@/components/firebase/firebaseConfig";

export const register = (email: string, password: string) =>
  createUserWithEmailAndPassword(auth, email, password);

export const login = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email, password);

export const logout = async () => {
  try {
    console.log("🚪 Starting logout process...");
    
    // Sign out from Firebase
    await signOut(auth);
    
    // Remove token from AsyncStorage
    await AsyncStorage.removeItem("userToken");
    
    console.log("✅ User logged out successfully");
    
    // Force navigation to login screen
    router.replace("/(auth)/login");
    
    return true;
  } catch (error) {
    console.error("❌ Logout error:", error);
    throw error;
  }
};