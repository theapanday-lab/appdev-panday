// app/profile.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const USER_KEY = "@user";

export default function Profile() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const user = await AsyncStorage.getItem(USER_KEY);
    if (user) setUsername(JSON.parse(user).username);
  };

  const logout = async () => {
    await AsyncStorage.removeItem(USER_KEY);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="person-circle" size={100} color="#fff" />
        <Text style={styles.title}>{username || "User Profile"}</Text>
        <Text style={styles.subtitle}>Manage your account</Text>
      </View>

      {/* Username Card */}
      <View style={styles.infoCard}>
        <Text style={styles.label}>Username</Text>
        <Text style={styles.value}>{username || "No user"}</Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* Back to Home */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
        <Ionicons name="arrow-back" size={20} color="#4CAF50" />
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E8F5E9", paddingBottom: 20 },

  header: {
    backgroundColor: "#4CAF50",
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    alignItems: "center",
  },
  title: { fontSize: 26, fontWeight: "bold", color: "#fff", marginTop: 10 },
  subtitle: { fontSize: 14, color: "#C8E6C9", marginTop: 5 },

  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: -40,
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  label: { fontSize: 14, color: "gray", marginTop: 10 },
  value: { fontSize: 18, fontWeight: "bold", color: "#333", marginTop: 2 },

  logoutButton: {
    flexDirection: "row",
    backgroundColor: "#f44336",
    marginHorizontal: 20,
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  logoutText: { color: "#fff", fontWeight: "bold", fontSize: 16, marginLeft: 8 },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  backText: { color: "#4CAF50", fontSize: 16, marginLeft: 5, fontWeight: "bold" },
});