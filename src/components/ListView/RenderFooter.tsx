import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function RenderFooter(isLoading: boolean) {
  if (!isLoading) return null;
  return (
    <View style={styles.footer}>
      <ActivityIndicator size="large" color="#2369ffff" />
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
