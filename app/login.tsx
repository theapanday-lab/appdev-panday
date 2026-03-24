// app/login.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

const USER_KEY = "@user"; // Key to store login info

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter username and password");
      return;
    }

    // Save user info to AsyncStorage
    await AsyncStorage.setItem(USER_KEY, JSON.stringify({ username }));

    // Navigate to Home
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      
      {/* Pet Logo / Emoji */}
      <Text style={styles.logo}>🐾</Text>

      {/* Title */}
      <Text style={styles.title}>PetCare Reminder</Text>

      {/* Username Input */}
      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      {/* Password Input */}
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Login Button */}
      <View style={styles.button}>
        <Button 
          title="Login" 
          color="#4CAF50"
          onPress={handleLogin} 
        />
      </View>

      {/* Optional: Register link */}
      <Text 
        style={styles.register}
        onPress={() => router.push("/register")}
      >
        Don't have an account? Register
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    padding:20,
    backgroundColor:"#E8F5E9", // light green background
  },
  logo:{
    fontSize:60,
    marginBottom:10,
  },
  title:{
    fontSize:28,
    fontWeight:"bold",
    color:"#2E7D32", // dark green
    marginBottom:30,
    textAlign:"center"
  },
  input:{
    width:"100%",
    borderWidth:1,
    borderColor:"#A5D6A7", // soft green border
    padding:12,
    marginBottom:15,
    borderRadius:10,
    backgroundColor:"white",
  },
  button:{
    width:"100%",
    marginTop:10,
    borderRadius:10,
    overflow:"hidden", // round the button corners
  },
  register:{
    marginTop:20,
    color:"#388E3C",
    textDecorationLine:"underline",
  }
});