// app/home.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PetCard from "../components/PetCard";
import { Pet } from "../types";

const PETS_KEY = "@pets";
const USER_KEY = "@user";

const { width } = Dimensions.get("window");

export default function Home() {
  const router = useRouter();
  const [pets, setPets] = useState<Pet[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<"home" | "addpet" | "petprofile" | "profile">("home");

  // Reload pets when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadPets();
    }, [])
  );

  const loadPets = async () => {
    const storedPets = await AsyncStorage.getItem(PETS_KEY);
    if (storedPets) setPets(JSON.parse(storedPets));
  };

  const deletePet = async (id: string) => {
    const updated = pets.filter((p) => p.id !== id);
    setPets(updated);
    await AsyncStorage.setItem(PETS_KEY, JSON.stringify(updated));
  };

  const categories = ["All", "Dog", "Cat", "Bird", "Fish", "Rabbit"];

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

  const filteredPets =
    activeCategory === "All"
      ? pets
      : pets.filter((p) => p.type === activeCategory);

  const handleTabPress = (tab: "home" | "addpet" | "profile") => {
    setActiveTab(tab);
    switch (tab) {
      case "home": router.push("/home"); break;
      case "addpet": router.push("/addpet"); break;
      case "profile": router.push("/profile"); break;
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back</Text>
          <Text style={styles.title}>Find your best friend</Text>
        </View>

        <TouchableOpacity
          onPress={async () => {
            await AsyncStorage.removeItem(USER_KEY);
            router.replace("/login");
          }}
        >
          <Ionicons name="log-out-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* CATEGORIES */}
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryButton, activeCategory === cat && styles.activeCategory]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={styles.categoryEmoji}>{getEmoji(cat)}</Text>
            <Text style={[styles.categoryText, activeCategory === cat && { color: "#fff" }]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* PET GRID USING PETCARD */}
      <FlatList
        data={filteredPets}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <PetCard
            pet={item}
            onPress={() => router.push(`/petprofile?id=${item.id}`)}
            deletePet={() => deletePet(item.id)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      />

      {/* NAVBAR */}
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => handleTabPress("home")}>
          <Ionicons name="home" size={24} color={activeTab === "home" ? "#4CAF50" : "#888"} />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleTabPress("addpet")}>
          <Ionicons name="add-circle" size={28} color={activeTab === "addpet" ? "#4CAF50" : "#888"} />
          <Text style={styles.navText}>Add</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleTabPress("profile")}>
          <Ionicons name="person" size={24} color={activeTab === "profile" ? "#4CAF50" : "#888"} />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F8F4" },

  header: {
    backgroundColor: "#4CAF50",
    padding: 20,
    paddingTop: 50,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  greeting: { color: "#C8E6C9" },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold" },

  categoryContainer: { flexDirection: "row", flexWrap: "wrap", padding: 10 },
  categoryButton: { backgroundColor: "#fff", padding: 10, borderRadius: 20, margin: 5 },
  activeCategory: { backgroundColor: "#4CAF50" },
  categoryEmoji: { marginRight: 5 },
  categoryText: { color: "#333" },

  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    position: "absolute",
    bottom: 0,
    width: width,
    height: 70,
    backgroundColor: "#fff",
  },
  navText: { fontSize: 12, textAlign: "center" },
});