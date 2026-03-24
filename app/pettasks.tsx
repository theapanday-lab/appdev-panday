// app/pettasks.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import uuid from "react-native-uuid";
import { Pet, Task } from "../types";

const PETS_KEY = "@pets";

export default function PetTasks() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const petId = params.petId as string;

  const [pet, setPet] = useState<Pet | null>(null);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    loadPet();
  }, []);

  const loadPet = async () => {
    const stored = await AsyncStorage.getItem(PETS_KEY);
    if (!stored) return;
    const pets: Pet[] = JSON.parse(stored);
    const selected = pets.find((p) => p.id === petId);
    if (selected) setPet(selected);
  };

  const savePet = async (updatedPet: Pet) => {
    const stored = await AsyncStorage.getItem(PETS_KEY);
    if (!stored) return;
    const pets: Pet[] = JSON.parse(stored);
    const index = pets.findIndex((p) => p.id === petId);
    if (index !== -1) {
      pets[index] = updatedPet;
      await AsyncStorage.setItem(PETS_KEY, JSON.stringify(pets));
      setPet(updatedPet);
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: String(uuid.v4()),
      type: newTask.trim(),
      date: new Date().toLocaleDateString(),
      done: false,
    };
    const updatedPet = { ...pet!, tasks: [...(pet!.tasks || []), task] };
    await savePet(updatedPet);
    setNewTask("");
  };

  const toggleTaskDone = async (taskId: string) => {
    const updatedTasks = pet!.tasks.map((t) => t.id === taskId ? { ...t, done: !t.done } : t);
    const updatedPet = { ...pet!, tasks: updatedTasks };
    await savePet(updatedPet);
  };

  const deleteTask = async (taskId: string) => {
    const updatedTasks = pet!.tasks.filter((t) => t.id !== taskId);
    const updatedPet = { ...pet!, tasks: updatedTasks };
    await savePet(updatedPet);
  };

  if (!pet) return <Text>Loading...</Text>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      <Text style={styles.title}>Tasks for {pet.name}</Text>

      {/* Add Task Input */}
      <View style={styles.taskInputContainer}>
        <TextInput
          placeholder="Add a new task (e.g., Walk, Groom)"
          value={newTask}
          onChangeText={setNewTask}
          style={styles.taskInput}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Task List */}
      {pet.tasks?.map((task) => (
        <View key={task.id} style={styles.taskCard}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => toggleTaskDone(task.id)}>
            <Text style={[styles.taskText, task.done && styles.taskDone]}>
              • {task.type} ({task.date})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => deleteTask(task.id)}>
            <Ionicons name="trash-outline" size={22} color="#f44336" />
          </TouchableOpacity>
        </View>
      ))}

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push(`/petprofile?id=${pet.id}`)}>
        <Ionicons name="arrow-back" size={20} color="#fff" />
        <Text style={styles.backButtonText}>Back to Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E8F5E9", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", color: "#4CAF50", marginBottom: 20 },

  taskInputContainer: { flexDirection: "row", marginBottom: 15 },
  taskInput: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#4CAF50",
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#4CAF50",
    padding: 12,
    marginLeft: 10,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  taskText: { fontSize: 16, color: "#333" },
  taskDone: { textDecorationLine: "line-through", color: "gray" },

  backButton: {
    flexDirection: "row",
    backgroundColor: "#4CAF50",
    marginTop: 20,
    paddingVertical: 12,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  backButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16, marginLeft: 5 },
});