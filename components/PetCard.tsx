import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Pet } from "../types";
import { Ionicons } from "@expo/vector-icons";

type PetCardProps = {
  pet: Pet;
  onPress?: () => void; // optional for navigating to profile
  deletePet?: (id: string) => void; // optional delete callback
};

export default function PetCard({ pet, onPress, deletePet }: PetCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* DELETE BUTTON */}
      {deletePet && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deletePet(pet.id)}
        >
          <Ionicons name="trash-outline" size={20} color="#fff" />
        </TouchableOpacity>
      )}

      {/* PET IMAGE */}
      <Image
        source={{ uri: pet.image || pet.defaultImage || "https://i.imgur.com/7k5rJ2B.png" }}
        style={styles.petImage}
      />

      {/* PET NAME & TYPE */}
      <Text style={styles.name}>{pet.name}</Text>
      <Text style={styles.type}>{pet.type}</Text>

      {/* AGE */}
      <Text style={styles.age}>
        Age: {pet.age} {pet.age > 1 ? "years" : "year"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    margin: 10,
    alignItems: "center",
    width: "48%", // for 2-column grid in Home.tsx
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
    position: "relative", // needed for delete button
  },
  deleteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#f44336",
    borderRadius: 12,
    padding: 4,
    zIndex: 2,
  },
  petImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
    textAlign: "center",
  },
  type: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4CAF50",
    textAlign: "center",
    marginBottom: 4,
  },
  age: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});