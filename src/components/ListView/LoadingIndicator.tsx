import { ActivityIndicator, View } from "react-native";

export default function LoadingIndicator() {
  return (
    <View style={{ paddingTop: 50 }}>
      <ActivityIndicator size="large" color="#2369ffff" />
    </View>
  );
}
