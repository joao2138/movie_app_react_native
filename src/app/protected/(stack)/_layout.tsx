import { UserProvider } from "@/src/contexts/userContext";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function Layout() {
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <UserProvider>
        <Stack
          screenOptions={{
            headerShown: true,
            title: "",
            headerTransparent: true,
          }}
        >
          <Stack.Screen name="details" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="search" options={{ headerShown: false }} />
        </Stack>
      </UserProvider>
    </View>
  );
}
