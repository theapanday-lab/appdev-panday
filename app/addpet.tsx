// app/AddPet.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import uuid from "react-native-uuid";
import { Pet } from "../types";

const PETS_KEY = "@pets";

export default function AddPet() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [favoriteFood, setFavoriteFood] = useState("");
  const [personality, setPersonality] = useState("");
  const [vaccinations, setVaccinations] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const petTypes = ["Dog", "Cat", "Bird", "Fish", "Rabbit"];

  const defaultImages: Record<string, string> = {
    Dog: "https://i.imgur.com/7k5rJ2B.png",
    Cat: "https://i.imgur.com/I9m0RPO.png",
    Bird: "https://i.imgur.com/ZQfX9Rs.png",
    Fish: "https://i.imgur.com/BX6Y6XL.png",
    Rabbit: "https://i.imgur.com/0I3kWgG.png",
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Permission needed.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const savePet = async () => {
    if (!name || !type || !age) {
      alert("Please fill required fields.");
      return;
    }

    const newPet: Pet = {
      id: String(uuid.v4()),
      name,
      type,
      breed,
      age: Number(age),
      gender,
      weight: weight ? Number(weight) : undefined,
      vaccinations,
      favoriteFood,
      personality,
      dateAdded: new Date().toLocaleDateString(),
      defaultImage: image || defaultImages[type] || "",
      tasks: [],
    };

    const json = await AsyncStorage.getItem(PETS_KEY);
    const pets: Pet[] = json ? JSON.parse(json) : [];
    pets.push(newPet);

    await AsyncStorage.setItem(PETS_KEY, JSON.stringify(pets));

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Your Pet 🐾</Text>

      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text>Upload Photo</Text>
        )}
      </TouchableOpacity>

      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Breed" value={breed} onChangeText={setBreed} style={styles.input} />
      <TextInput placeholder="Age" value={age} onChangeText={setAge} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Gender" value={gender} onChangeText={setGender} style={styles.input} />
      <TextInput placeholder="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Favorite Food" value={favoriteFood} onChangeText={setFavoriteFood} style={styles.input} />
      <TextInput placeholder="Vaccinations" value={vaccinations} onChangeText={setVaccinations} style={styles.input} />

      <Text style={styles.label}>Type</Text>
      <View style={styles.typeContainer}>
        {petTypes.map((pet) => (
          <TouchableOpacity
            key={pet}
            style={[styles.typeButton, type === pet && styles.selectedType]}
            onPress={() => setType(pet)}
          >
            <Text style={{ color: type === pet ? "#fff" : "#2E7D32" }}>{pet}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={savePet}>
        <Text style={styles.saveText}>Save Pet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#E8F5E9" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },

  imagePicker: {
    height: 120,
    width: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  image: { height: 120, width: 120, borderRadius: 60 },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  label: { marginTop: 10, marginBottom: 5, fontWeight: "bold" },

  typeContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  typeButton: {
    padding: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#4CAF50",
  },
  selectedType: { backgroundColor: "#4CAF50" },

  saveButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  saveText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});