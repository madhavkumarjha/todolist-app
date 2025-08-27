// services/todoService.ts
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/components/firebase/firebaseConfig";

// Listen to todos for a specific user
export const listenToTodos = (
  userId: string,
  callback: (todos: any[]) => void
) => {
  const q = query(collection(db, "todos"), where("userId", "==", userId));

  return onSnapshot(
    q,
    (snapshot) => {
      const todos = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(todos);
    },
    (error) => {
      console.error("🔥 Firestore listen error:", error.code, error.message);
    }
  );
};


export const addTodo = async (userId: string, text: string) => {
  await addDoc(collection(db, "todos"), {
    userId,
    text,
    completed: false,
    createdAt: new Date(),
  });
};

export const toggleTodo = async (id: string, completed: boolean) => {
  const todoRef = doc(db, "todos", id);
  await updateDoc(todoRef, { completed });
};

export const deleteTodo = async (id: string) => {
  await deleteDoc(doc(db, "todos", id));
};
