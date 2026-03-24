// components/PetCard.tsx
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Pet } from "../types";

type PetCardProps = {
  pet: Pet;
  deletePet: () => void;
  onPress?: () => void; // optional for navigating to profile
};

export default function PetCard({ pet, deletePet, onPress }: PetCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* PET IMAGE */}
      <Image
        source={{ uri: pet.image || pet.defaultImage || "https://i.imgur.com/7k5rJ2B.png" }}
        style={styles.petImage}
      />

      {/* PET NAME & TYPE */}
      <View style={styles.header}>
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.type}>{pet.type}</Text>
      </View>

      {/* AGE */}
      <Text style={styles.age}>Age: {pet.age} {pet.age > 1 ? "years" : "year"}</Text>

     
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
  },
  petImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 5,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
  type: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4CAF50",
  },
  age: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  footer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  deleteButton: {
    backgroundColor: "#f44336",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});