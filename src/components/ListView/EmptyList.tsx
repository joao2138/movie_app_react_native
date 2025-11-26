import { StyleSheet, Text, View } from "react-native";

const message = "Nenhum filme encontrado.";

export default function EmptyList(shouldRender: boolean, text = message) {
  if (!shouldRender) return null;

  return (
    <View>
      <Text style={styles.emptyText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#999",
  },
});
