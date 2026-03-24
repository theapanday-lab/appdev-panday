// AppNavigator.tsx
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

// Import pages directly from app folder
import AddPetScreen from "../app/addpet";
import HomeScreen from "../app/home";
import SplashScreen from "../app/index";
import LoginScreen from "../app/login";
import PetDetailScreen from "../app/petdetail";

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
  AddPet: undefined;
  PetDetail: { pet: string }; // pet passed as JSON string
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddPet" component={AddPetScreen} />
        <Stack.Screen name="PetDetail" component={PetDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}