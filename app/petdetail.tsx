// app/PetDetail.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import uuid from "react-native-uuid";
import { Pet, Task } from "../types";

const PETS_KEY = "@pets";

const defaultImages: Record<string, string> = {
  Dog: "https://i.imgur.com/7k5rJ2B.png",
  Cat: "https://i.imgur.com/I9m0RPO.png",
  Bird: "https://i.imgur.com/ZQfX9Rs.png",
  Fish: "https://i.imgur.com/BX6Y6XL.png",
  Rabbit: "https://i.imgur.com/0I3kWgG.png",
};

const getEmoji = (type: string) => {
  switch (type) {
    case "Dog": return "🐶";
    case "Cat": return "🐱";
    case "Bird": return "🐦";
    case "Fish": return "🐠";
    case "Rabbit": return "🐰";
    default: return "🐾";
  }
};

export default function PetDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const initialPet = params.pet ? JSON.parse(params.pet as string) : null;
  const [pet, setPet] = useState<Pet | null>(initialPet);

  if (!pet) return <Text>Pet not found</Text>;

  const savePetToStorage = async (updatedPet: Pet) => {
    const json = await AsyncStorage.getItem(PETS_KEY);
    const pets: Pet[] = json ? JSON.parse(json) : [];
    const newPets = pets.map(p => p.id === pet.id ? updatedPet : p);
    await AsyncStorage.setItem(PETS_KEY, JSON.stringify(newPets));
  };

  const addTask = async (type: Task["type"]) => {
    const task: Task = {
      id: String(uuid.v4()),
      type,
      date: new Date().toISOString(),
      done: false,
    };

    const updatedPet = {
      ...pet,
      tasks: [...pet.tasks, task],
    };

    setPet(updatedPet);
    await savePetToStorage(updatedPet);

    // Schedule notification
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${type} Reminder`,
        body: `Time to ${type.toLowerCase()} ${pet.name}`,
      },
      trigger: { seconds: 5 } as any,
    });

    Alert.alert("Task added!", `${type} reminder set for ${pet.name}.`);
  };

  const toggleTask = async (taskId: string) => {
    if (!pet) return;
    const updatedTasks = pet.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t);
    const updatedPet = { ...pet, tasks: updatedTasks };
    setPet(updatedPet);
    await savePetToStorage(updatedPet);
  };

  return (
    <View style={styles.container}>
      {/* Pet Image */}
      <Image
        source={{ uri: pet.image || defaultImages[pet.type] }}
        style={styles.petImage}
      />
      
      {/* Pet Info */}
      <Text style={styles.title}>{pet.name} {getEmoji(pet.type)}</Text>
      <Text style={styles.infoText}>Type: {pet.type}</Text>
      <Text style={styles.infoText}>Age: {pet.age}</Text>

      {/* Tasks Section */}
      <View style={styles.taskSection}>
        <Text style={styles.taskTitle}>Tasks</Text>
        {pet.tasks.length === 0 && <Text style={{ color: "#777" }}>No tasks yet.</Text>}

        <FlatList
          data={pet.tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.taskItem, item.done && styles.taskDone]}
              onPress={() => toggleTask(item.id)}
            >
              <Text style={{ fontSize: 16 }}>
                {item.type} - {item.done ? "✅" : "❌"}
              </Text>
              <Text style={styles.taskDate}>{new Date(item.date).toLocaleString()}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonRow}>
        {["Feed", "Groom", "Vet"].map((t) => (
          <TouchableOpacity
            key={t}
            style={styles.actionButton}
            onPress={() => addTask(t as any)}
          >
            <Text style={styles.buttonText}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#E8F5E9" },
  petImage: { width: 120, height: 120, borderRadius: 60, alignSelf: "center", marginBottom: 15 },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", color: "#2E7D32", marginBottom: 5 },
  infoText: { fontSize: 16, textAlign: "center", marginBottom: 2, color: "#4CAF50" },
  taskSection: { marginVertical: 20 },
  taskTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10, color: "#2E7D32" },
  taskItem: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskDone: { backgroundColor: "#C8E6C9" },
  taskDate: { fontSize: 12, color: "#777" },
  buttonRow: { flexDirection: "row", justifyContent: "space-around" },
  actionButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: { color: "white", fontWeight: "bold" },
});