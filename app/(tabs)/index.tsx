import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { addTodo,listenToTodos } from "@/components/services/todoService";
import { useAuth } from "@/contexts/AuthContext";

export default function TodoScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<any[]>([]);
    const { user} = useAuth();
    // console.log(user?.uid);
    

// useEffect(() => {
//   if (!user?.uid) return; // wait until user is available

//   const unsubscribe = listenToTodos(user.uid, (newTasks) => {
//     setTasks(newTasks);
//   });

//   return () => unsubscribe();
// }, []);


  const addTask = () => {
    if (task.trim() === "") return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: task, completed: false },
    ]);
    setTask("");
  };

  const toggleComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <TouchableOpacity onPress={() => toggleComplete(item.id)}>
              {item.completed ? (
                <Ionicons name="checkbox" size={24} color="#2563eb" />
              ) : (
                <Ionicons name="square-outline" size={24} color="#999" />
              )}
            </TouchableOpacity>

            <Text
              style={[styles.taskText, item.completed && styles.taskCompleted]}
            >
              {item.title}
            </Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Feather name="trash" size={20} color="#888" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 20,
    flex: 1,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addBtn: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    gap: 12,
  },
  taskText: {
    flex: 1,
    fontSize: 14,
  },
  taskCompleted: {
    textDecorationLine: "line-through",
    color: "#999",
  },
});
