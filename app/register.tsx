import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Register() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    // You can add AsyncStorage later
    router.replace("/home");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>🐾</Text>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.button}>
        <Button
          title="Register"
          color="#4CAF50"
          onPress={handleRegister}
        />
      </View>

      <Text
        style={styles.login}
        onPress={() => router.push("/login")}
      >
        Already have an account? Login
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    padding:20,
    backgroundColor:"#E8F5E9"
  },
  logo:{
    fontSize:60,
    marginBottom:10
  },
  title:{
    fontSize:28,
    fontWeight:"bold",
    color:"#2E7D32",
    marginBottom:30
  },
  input:{
    width:"100%",
    borderWidth:1,
    borderColor:"#A5D6A7",
    padding:12,
    marginBottom:15,
    borderRadius:10,
    backgroundColor:"white"
  },
  button:{
    width:"100%",
    marginTop:10,
    borderRadius:10,
    overflow:"hidden"
  },
  login:{
    marginTop:20,
    color:"#388E3C",
    textDecorationLine:"underline"
  }
});