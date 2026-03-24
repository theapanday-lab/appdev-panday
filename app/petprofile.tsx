// app/petprofile.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Pet } from "../types";

const PETS_KEY = "@pets";

export default function PetProfile() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const petId = params.id as string;

  const [pet, setPet] = useState<Pet | null>(null);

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

  const deletePet = async () => {
    const stored = await AsyncStorage.getItem(PETS_KEY);
    if (!stored) return;
    let pets: Pet[] = JSON.parse(stored);
    pets = pets.filter((p) => p.id !== petId);
    await AsyncStorage.setItem(PETS_KEY, JSON.stringify(pets));
    router.push("/home");
  };

  if (!pet)
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.title}>Pet not found</Text>
        <TouchableOpacity onPress={() => router.push("/home")}>
          <Text style={styles.backText}>⬅ Back to Home</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* Header Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>{pet.name}</Text>
      </View>

      {/* Pet Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={{ uri: pet.defaultImage || "https://i.imgur.com/7k5rJ2B.png" }}
          style={styles.petImage}
        />
      </View>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Basic Info</Text>
        <Text style={styles.label}>Type: <Text style={styles.value}>{pet.type}</Text></Text>
        <Text style={styles.label}>Breed: <Text style={styles.value}>{pet.breed ?? "-"}</Text></Text>
        <Text style={styles.label}>Age: <Text style={styles.value}>{pet.age}</Text> years</Text>
        <Text style={styles.label}>Gender: <Text style={styles.value}>{pet.gender ?? "-"}</Text></Text>

        <Text style={styles.sectionTitle}>Health & Care</Text>
        <Text style={styles.label}>Weight: <Text style={styles.value}>{pet.weight ?? "-"}</Text></Text>
        <Text style={styles.label}>Vaccinations: <Text style={styles.value}>{pet.vaccinations ?? "-"}</Text></Text>

        <Text style={styles.sectionTitle}>Lifestyle</Text>
        <Text style={styles.label}>Favorite Food: <Text style={styles.value}>{pet.favoriteFood ?? "-"}</Text></Text>
        <Text style={styles.label}>Personality: <Text style={styles.value}>{pet.personality ?? "-"}</Text></Text>
        <Text style={styles.label}>Added On: <Text style={styles.value}>{pet.dateAdded ?? "-"}</Text></Text>
      </View>

      {/* Task Button */}
      <TouchableOpacity
        style={styles.taskButton}
        onPress={() => router.push(`/pettasks?petId=${pet.id}`)}
      >
        <Ionicons name="checkmark-circle-outline" size={24} color="#fff" />
        <Text style={styles.taskButtonText}>Manage Tasks</Text>
      </TouchableOpacity>

      {/* Delete Pet Button */}
      <TouchableOpacity style={styles.deleteButton} onPress={deletePet}>
        <Ionicons name="trash-outline" size={20} color="#fff" />
        <Text style={styles.deleteButtonText}>Delete Pet</Text>
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
        <Ionicons name="arrow-back" size={20} color="#fff" />
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F4F8" },

  // Pet not found
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F4F8",
    padding: 20,
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 20 },
  backText: { color: "#4CAF50", fontSize: 16, fontWeight: "bold" },

  // Header Banner
  banner: {
    backgroundColor: "#4CAF50",
    height: 130,
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 8,
  },
  bannerText: { color: "#fff", fontSize: 26, fontWeight: "bold" },

  // Pet Avatar
  avatarContainer: { alignItems: "center", marginTop: -70 },
  petImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },

  // Info Card
  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 25,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 15,
    elevation: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#4CAF50", marginTop: 10, marginBottom: 8 },
  label: { fontSize: 16, color: "#666", marginVertical: 3 },
  value: { fontWeight: "bold", color: "#333" },

  // Task Button
  taskButton: {
    flexDirection: "row",
    backgroundColor: "#4CAF50",
    marginHorizontal: 50,
    marginTop: 25,
    paddingVertical: 16,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  taskButtonText: { color: "#fff", fontWeight: "bold", fontSize: 18, marginLeft: 12 },

  // Delete Button
  deleteButton: {
    flexDirection: "row",
    backgroundColor: "#f44336",
    marginHorizontal: 50,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  deleteButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16, marginLeft: 8 },

  // Back Button
  backButton: {
    flexDirection: "row",
    backgroundColor: "#4CAF50",
    marginHorizontal: 50,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 5,
  },
  backButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16, marginLeft: 8 },
});