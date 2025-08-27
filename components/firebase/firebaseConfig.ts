import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
  Auth,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBJKFhuAxyyAYOSlx3vOl0hBFl29PuvYmQ",
  authDomain: "expo-auth-88059.firebaseapp.com",
  projectId: "expo-auth-88059",
  storageBucket: "expo-auth-88059.firebasestorage.app",
  messagingSenderId: "989042655342",
  appId: "1:989042655342:web:fef96dab3d98036e2ce67f",
};

// Ensure we don’t reinitialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Ensure we only init Auth once with persistence
let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} catch (e) {
  auth = getAuth(app); // fallback if already initialized
}

const db = getFirestore(app);

export { app, auth, db };
