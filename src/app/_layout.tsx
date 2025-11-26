import { Stack } from "expo-router";
import { StatusBar, View } from "react-native";
import Toast from "react-native-toast-message";
import { toastConfig } from "../components/toastBar/toastBarStyles";

export default function Layout() {
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent={true}
      />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index"></Stack.Screen>
      </Stack>

      <Toast config={toastConfig} />
    </View>
  );
}
